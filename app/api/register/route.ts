import { NextRequest, NextResponse } from "next/server";
import {
  getSchema,
  toFieldErrors,
  toRegistrationRow,
} from "@/lib/register-utils";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

type AnyForm = Record<string, string>;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 40;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: NextRequest) {
  const xForwardedFor = request.headers.get("x-forwarded-for");
  if (xForwardedFor) {
    return xForwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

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

function isRateLimitAllowed(ip: string) {
  const now = Date.now();

  if (rateLimitStore.size > 5000) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (now > entry.resetAt) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(ip);

  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  rateLimitStore.set(ip, existing);
  return true;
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

    const clientIp = getClientIp(request);
    if (!isRateLimitAllowed(clientIp)) {
      return NextResponse.json(
        {
          message:
            "Too many registration attempts. Please try again in a few minutes.",
        },
        { status: 429 },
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
    ) as Record<string, unknown>;
    const passType = String(parsedBody.passType || "").trim();
    const data =
      typeof parsedBody.data === "object" && parsedBody.data !== null
        ? (parsedBody.data as AnyForm)
        : {};

    if (!passType) {
      return NextResponse.json(
        { message: "Pass type is required." },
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

    const supabase = getSupabaseAdmin();
    const row = toRegistrationRow(passType, parsed.data);

    const { error } = await supabase.from("registrations").insert(row);

    if (error) {
      console.error("Supabase insert failed:", error);
      return NextResponse.json(
        {
          message:
            "Unable to save registration at the moment. Please try again.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Registration submitted successfully.",
    });
  } catch (error) {
    console.error("Registration save failed:", error);
    return NextResponse.json(
      {
        message: "Unable to save registration at the moment. Please try again.",
      },
      { status: 500 },
    );
  }
}
