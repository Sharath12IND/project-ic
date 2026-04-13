import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import {
  getSchema,
  toFieldErrors,
  toRegistrationRow,
} from "@/lib/register-utils";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

type AnyForm = Record<string, string>;

type OrderRequestBody = {
  passType?: string;
  data?: AnyForm;
};

function isAllowedOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }

  const forwardedHost = request.headers.get("x-forwarded-host");
  const host = forwardedHost || request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto") || "https";
  const runtimeOrigin = host ? `${protocol}://${host}` : null;
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim() || null;

  const allowedOrigins = [runtimeOrigin, configuredOrigin].filter(Boolean);
  return allowedOrigins.includes(origin);
}

function getRazorpayClient() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error("Razorpay credentials are not configured.");
  }

  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { message: "Unsupported content type." },
        { status: 415 },
      );
    }

    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        { message: "Origin not allowed." },
        { status: 403 },
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid JSON payload." },
        { status: 400 },
      );
    }

    const parsedBody = (
      typeof body === "object" && body !== null ? body : {}
    ) as OrderRequestBody;
    const passType = String(parsedBody.passType || "").trim();
    const data =
      typeof parsedBody.data === "object" && parsedBody.data !== null
        ? parsedBody.data
        : {};

    const onlinePasses = new Set([
      "hackathon",
      "startup",
      "school",
      "delegate",
      "visitor",
    ]);
    if (!onlinePasses.has(passType) && !passType.startsWith("stall-")) {
      return NextResponse.json(
        { message: "Invalid pass type for online payment." },
        { status: 400 },
      );
    }

    const schema = getSchema(passType);
    if (!schema) {
      return NextResponse.json(
        { message: "Invalid pass type." },
        { status: 400 },
      );
    }

    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Please correct the highlighted fields.",
          fieldErrors: toFieldErrors(parsed.error.issues),
        },
        { status: 400 },
      );
    }

    const row = toRegistrationRow(passType, parsed.data);
    if (!row.amount_expected || row.amount_expected <= 0) {
      return NextResponse.json(
        { message: "Invalid amount for payment." },
        { status: 400 },
      );
    }

    const razorpay = getRazorpayClient();
    const order = await razorpay.orders.create({
      amount: Math.round(row.amount_expected * 100),
      currency: row.currency || "INR",
      receipt: `reg_${passType}_${Date.now()}`,
      notes: {
        passType,
      },
    });

    const supabase = getSupabaseAdmin();
    const insertRow = {
      ...row,
      payment_status: "initiated",
      payment_provider: "razorpay",
      payment_order_id: order.id,
    };

    const { error } = await supabase.from("registrations").insert(insertRow);

    if (error) {
      console.error("Supabase insert failed:", error);
      return NextResponse.json(
        { message: "Unable to create payment order. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error) {
    console.error("Razorpay order creation failed:", error);
    return NextResponse.json(
      { message: "Unable to create payment order. Please try again." },
      { status: 500 },
    );
  }
}
