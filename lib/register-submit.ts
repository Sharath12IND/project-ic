import { z } from "zod";

const RAZORPAY_SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";
const ONLINE_PAYMENT_PASS_TYPES = new Set([
  "hackathon",
  "startup",
  "school",
  "delegate",
  "visitor",
  "stall-premium",
  "stall-powered",
  "stall-standard",
]);

type OrderPayload = {
  orderId?: string;
  amount?: number;
  currency?: string;
  message?: string;
  fieldErrors?: Record<string, string>;
};

type VerifyPayload = {
  message?: string;
};

type SubmitRegistrationArgs = {
  passType: string;
  data: Record<string, string>;
  schema: z.ZodTypeAny;
  setErrors: (errors: Record<string, string>) => void;
  setSubmitting: (value: boolean) => void;
  setSubmitted: (value: boolean) => void;
};

function toFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  error.issues.forEach((issue) => {
    const key = issue.path[0] as string;
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  });
  return fieldErrors;
}

function loadRazorpayScript() {
  return new Promise<boolean>((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }

    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existing = document.querySelector(
      `script[src="${RAZORPAY_SCRIPT_SRC}"]`,
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function getPrefill(data: Record<string, string>) {
  return {
    name: data.name || data.studentName || data.contactName || "",
    email: data.email || "",
    contact: data.phone || data.parentPhone || "",
  };
}

function isOnlinePaymentPass(passType: string) {
  if (passType.startsWith("stall-")) {
    return true;
  }
  return ONLINE_PAYMENT_PASS_TYPES.has(passType);
}

export async function submitRegistration({
  passType,
  data,
  schema,
  setErrors,
  setSubmitting,
  setSubmitted,
}: SubmitRegistrationArgs) {
  const result = schema.safeParse(data);
  if (!result.success) {
    setErrors(toFieldErrors(result.error));
    return;
  }

  const parsedData = result.data as Record<string, string>;

  setSubmitting(true);
  try {
    if (isOnlinePaymentPass(passType)) {
      const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!keyId) {
        setErrors({
          form: "Payment configuration is missing. Please contact support.",
        });
        return;
      }

      const orderResponse = await fetch("/api/payments/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          passType,
          data: parsedData,
        }),
      });

      const orderPayload = (await orderResponse
        .json()
        .catch(() => ({}))) as OrderPayload;
      if (!orderResponse.ok) {
        if (orderPayload.fieldErrors) {
          setErrors(orderPayload.fieldErrors);
        } else {
          setErrors({
            form: orderPayload.message || "Unable to create payment order.",
          });
        }
        return;
      }

      if (
        !orderPayload.orderId ||
        !orderPayload.amount ||
        !orderPayload.currency
      ) {
        setErrors({ form: "Unable to start payment. Please try again." });
        return;
      }

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        setErrors({
          form: "Unable to load payment gateway. Please try again.",
        });
        return;
      }

      const checkout = new window.Razorpay({
        key: keyId,
        amount: orderPayload.amount,
        currency: orderPayload.currency,
        order_id: orderPayload.orderId,
        name: "Innovators Conclave 2026",
        description: "Event Pass Registration",
        prefill: getPrefill(parsedData),
        notes: { passType },
        theme: { color: "#5227ff" },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
          },
        },
        handler: async (response) => {
          try {
            const verifyResponse = await fetch(
              "/api/payments/razorpay/verify",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  passType,
                  data: parsedData,
                  payment: response,
                }),
              },
            );

            const verifyPayload = (await verifyResponse
              .json()
              .catch(() => ({}))) as VerifyPayload;
            if (!verifyResponse.ok) {
              setErrors({
                form: verifyPayload.message || "Payment verification failed.",
              });
              return;
            }

            setSubmitted(true);
          } catch {
            setErrors({
              form: "Payment verification failed. Please contact support.",
            });
          } finally {
            setSubmitting(false);
          }
        },
      });

      checkout.on("payment.failed", (response) => {
        const description = response?.error?.description;
        setErrors({ form: description || "Payment failed. Please try again." });
        setSubmitting(false);
      });

      checkout.open();
      return;
    }

    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        passType,
        data: parsedData,
      }),
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const serverFieldErrors = payload?.fieldErrors;
      if (serverFieldErrors && typeof serverFieldErrors === "object") {
        setErrors(serverFieldErrors);
      } else {
        setErrors({
          form: payload?.message || "Submission failed. Please try again.",
        });
      }
      return;
    }

    setSubmitted(true);
  } catch {
    setErrors({
      form: "Network error. Please check your connection and try again.",
    });
  } finally {
    setSubmitting(false);
  }
}
