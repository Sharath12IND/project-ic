import {
  delegateSchema,
  hackathonSchema,
  mediaSchema,
  schoolSchema,
  sponsorSchema,
  startupSchema,
  stallSchema,
  visitorSchema,
} from "@/lib/register-schemas";
import type { ZodIssue } from "zod";

type AnyForm = Record<string, string>;

const FORM_SCHEMAS = {
  delegate: delegateSchema,
  visitor: visitorSchema,
  startup: startupSchema,
  hackathon: hackathonSchema,
  media: mediaSchema,
  school: schoolSchema,
  sponsor: sponsorSchema,
} as const;

export const PASS_PRICING: Record<string, number> = {
  delegate: 1200,
  visitor: 800,
  startup: 1200,
  hackathon: 1000,
  media: 0,
  school: 500,
  "stall-premium": 9440,
  "stall-powered": 7670,
  "stall-standard": 5900,
  sponsor: 0,
};

export function getSchema(passType: string) {
  if (passType.startsWith("stall-")) {
    return stallSchema;
  }
  return FORM_SCHEMAS[passType as keyof typeof FORM_SCHEMAS];
}

export function getSheetName(passType: string) {
  if (passType.startsWith("stall-")) {
    const tier = passType.replace("stall-", "").trim();
    const prettyTier = tier
      ? `${tier.charAt(0).toUpperCase()}${tier.slice(1)}`
      : "General";
    return `Stall ${prettyTier}`.slice(0, 31);
  }

  const pretty = passType
    .split("-")
    .map((chunk) =>
      chunk ? `${chunk.charAt(0).toUpperCase()}${chunk.slice(1)}` : chunk,
    )
    .join(" ");

  return pretty.slice(0, 31);
}

export function toFieldErrors(issues: ZodIssue[]) {
  const fieldErrors: Record<string, string> = {};
  issues.forEach((issue) => {
    const field = issue.path[0];
    if (typeof field === "string" && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  });
  return fieldErrors;
}

function redactIdentifier(value: string | undefined, visibleDigits = 4) {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  const clean = trimmed.replace(/\s+/g, "");
  if (clean.length <= visibleDigits) {
    return "*".repeat(clean.length);
  }

  const visible = clean.slice(-visibleDigits);
  return `${"*".repeat(clean.length - visibleDigits)}${visible}`;
}

function sanitizeFormData(data: AnyForm) {
  const sanitized = { ...data };

  if (sanitized.aadhaar) {
    sanitized.aadhaar = redactIdentifier(sanitized.aadhaar) ?? "";
  }

  if (sanitized.cin) {
    sanitized.cin = redactIdentifier(sanitized.cin) ?? "";
  }

  if (sanitized.transactionId) {
    sanitized.transactionId = redactIdentifier(sanitized.transactionId) ?? "";
  }

  return sanitized;
}

function parseCurrencyAmount(value: string | undefined) {
  if (!value) return 0;
  const cleaned = value.replace(/[,\s]/g, "");
  const amount = Number(cleaned);
  if (!Number.isFinite(amount) || amount < 0) return 0;
  return Number(amount.toFixed(2));
}

function parseTransferDate(value: string | undefined) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

export function toRegistrationRow(passType: string, data: AnyForm) {
  const isSponsor = passType === "sponsor";
  const amountExpected = isSponsor
    ? parseCurrencyAmount(data.amount)
    : (PASS_PRICING[passType] ?? 0);
  const isSchool = passType === "school";
  const isStall = passType.startsWith("stall-");

  const fullName = isSponsor
    ? data.contactName
    : isSchool
      ? data.studentName
      : isStall
        ? data.contactName
        : data.name;

  const phone = isSchool ? data.parentPhone : data.phone;
  const stallType = isStall ? passType.replace("stall-", "") : null;

  return {
    pass_type: passType,
    pass_label: getSheetName(passType),
    stall_type: stallType,
    full_name: fullName ?? null,
    company_name: data.companyName || data.startupName || null,
    email: data.email ?? null,
    phone: phone ?? null,
    aadhaar: data.aadhaar?.trim() || null,
    cin: data.cin?.trim() || null,
    gst_number: data.gstNumber || null,
    institution:
      data.institution ||
      data.schoolName ||
      data.organisation ||
      data.outletName ||
      data.companyName ||
      null,
    designation: data.designation || null,
    amount_expected: amountExpected,
    amount_paid: isSponsor ? amountExpected : 0,
    currency: "INR",
    payment_status: isSponsor ? "initiated" : "pending",
    payment_provider: isSponsor ? "bank_transfer" : null,
    payment_order_id: null,
    payment_transaction_id: isSponsor ? (data.transactionId ?? null) : null,
    paid_at: isSponsor ? parseTransferDate(data.transferDate) : null,
    form_data: sanitizeFormData(data),
    submitted_at: new Date().toISOString(),
  };
}
