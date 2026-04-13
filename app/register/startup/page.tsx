"use client";

import { useCallback, useEffect, useMemo } from "react";
import { useRegisterStore } from "@/lib/register-store";
import { startupSchema } from "@/lib/register-schemas";
import { submitRegistration } from "@/lib/register-submit";
import { RegisterFormLayout } from "@/components/register/RegisterFormLayout";
import { FormField } from "@/components/register/FormField";

const PASS = "startup";

export default function StartupRegister() {
  const {
    formData,
    errors,
    legalAccepted,
    submitting,
    submitted,
    setField,
    setErrors,
    clearErrors,
    setLegalAccepted,
    setSubmitting,
    setSubmitted,
    reset,
  } = useRegisterStore();
  const data = useMemo(() => formData[PASS] || {}, [formData]);

  useEffect(() => {
    reset();
  }, [reset]);

  const handleSubmit = useCallback(async () => {
    clearErrors();
    await submitRegistration({
      passType: PASS,
      data,
      schema: startupSchema,
      setErrors,
      setSubmitting,
      setSubmitted,
    });
  }, [data, clearErrors, setErrors, setSubmitting, setSubmitted]);

  const set = (field: string) => (value: string) =>
    setField(PASS, field, value);

  return (
    <RegisterFormLayout
      passType="Startup"
      passLabel="Startup Pass"
      price="₹1,200"
      priceNote="Per person · Includes pitch opportunity · Startup Expo selection (top 20)"
      onSubmit={handleSubmit}
      submitting={submitting}
      submitted={submitted}
      legalAccepted={legalAccepted}
      onLegalChange={setLegalAccepted}
      formError={errors.form}
    >
      <FormField
        label="Full Name"
        name="name"
        value={data.name || ""}
        onChange={set("name")}
        error={errors.name}
        placeholder="Your full name"
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        value={data.email || ""}
        onChange={set("email")}
        error={errors.email}
        placeholder="Your email address"
      />
      <FormField
        label="Phone"
        name="phone"
        type="tel"
        value={data.phone || ""}
        onChange={set("phone")}
        error={errors.phone}
        placeholder="Your phone number"
      />
      <FormField
        label="Aadhaar Number"
        name="aadhaar"
        type="tel"
        value={data.aadhaar || ""}
        onChange={set("aadhaar")}
        error={errors.aadhaar}
        placeholder="12-digit Aadhaar number"
      />
      <FormField
        label="CIN (Corporate Identification Number)"
        name="cin"
        value={data.cin || ""}
        onChange={set("cin")}
        error={errors.cin}
        placeholder="21-character CIN"
      />
      <FormField
        label="Startup / Company Name"
        name="startupName"
        value={data.startupName || ""}
        onChange={set("startupName")}
        error={errors.startupName}
        placeholder="Name of your startup or company"
      />
      <FormField
        label="Your Designation"
        name="designation"
        value={data.designation || ""}
        onChange={set("designation")}
        error={errors.designation}
        placeholder="Your role in the startup"
      />
    </RegisterFormLayout>
  );
}
