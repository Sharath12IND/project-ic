import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  getSchema,
  toFieldErrors,
  toRegistrationRow,
} from "@/lib/register-utils";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

type AnyForm = Record<string, string>;

type VerifyPayload = {
  razorpay_payment_id?: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
};

type VerifyRequestBody = {
  passType?: string;
  data?: AnyForm;
  payment?: VerifyPayload;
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

function verifySignature(
  orderId: string,
  paymentId: string,
  signature: string,
) {
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    throw new Error("Razorpay credentials are not configured.");
  }

  const payload = `${orderId}|${paymentId}`;
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(payload)
    .digest("hex");

  return expected === signature;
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
    ) as VerifyRequestBody;
    const passType = String(parsedBody.passType || "").trim();
    const data =
      typeof parsedBody.data === "object" && parsedBody.data !== null
        ? parsedBody.data
        : {};
    const payment = parsedBody.payment || {};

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

    const orderId = String(payment.razorpay_order_id || "").trim();
    const paymentId = String(payment.razorpay_payment_id || "").trim();
    const signature = String(payment.razorpay_signature || "").trim();

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { message: "Missing payment confirmation details." },
        { status: 400 },
      );
    }

    const signatureValid = verifySignature(orderId, paymentId, signature);
    const supabase = getSupabaseAdmin();

    if (!signatureValid) {
      await supabase
        .from("registrations")
        .update({
          payment_status: "failed",
          payment_transaction_id: paymentId,
        })
        .eq("payment_order_id", orderId);

      return NextResponse.json(
        { message: "Payment verification failed." },
        { status: 400 },
      );
    }

    const row = toRegistrationRow(passType, parsed.data);
    const { error } = await supabase
      .from("registrations")
      .update({
        payment_status: "paid",
        amount_paid: row.amount_expected,
        payment_provider: "razorpay",
        payment_transaction_id: paymentId,
        payment_order_id: orderId,
        paid_at: new Date().toISOString(),
      })
      .eq("payment_order_id", orderId);

    if (error) {
      console.error("Supabase update failed:", error);
      return NextResponse.json(
        { message: "Unable to verify payment. Please contact support." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Razorpay verification failed:", error);
    return NextResponse.json(
      { message: "Unable to verify payment. Please contact support." },
      { status: 500 },
    );
  }
}
