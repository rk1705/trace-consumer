"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useFunnel } from "@/lib/store";
import { Button } from "./Button";

type FormValues = { email: string; consent: boolean };

export function LeadForm() {
  const router = useRouter();
  const { pharmacy, testKey, slot } = useFunnel();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: { email: "", consent: false } });

  async function onSubmit(values: FormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.email,
          consent: values.consent === true,
          pharmacyId: pharmacy?.id,
          pharmacyName: pharmacy?.name,
          testKey: testKey ?? undefined,
          slot: slot ?? undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setServerError(data.error ?? "Etwas ist schiefgelaufen. Bitte erneut versuchen.");
        return;
      }
      router.push("/danke");
    } catch {
      setServerError("Netzwerkfehler. Bitte erneut versuchen.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          E-Mail-Adresse
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="du@beispiel.de"
          className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-base outline-none focus:border-accent"
          {...register("email", {
            required: "Bitte gib deine E-Mail an.",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Bitte eine gültige E-Mail." },
          })}
        />
        {errors.email && <p className="mt-1 text-sm text-warn">{errors.email.message}</p>}
      </div>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 accent-[var(--color-accent)]"
          {...register("consent", { required: true })}
        />
        <span>
          Ich möchte informiert werden, sobald Trace.health in meiner Apotheke startet, und
          stimme der Verarbeitung meiner E-Mail gemäß{" "}
          <a href="/datenschutz" className="underline hover:text-ink">
            Datenschutz
          </a>{" "}
          zu.
        </span>
      </label>
      {errors.consent && (
        <p className="-mt-2 text-sm text-warn">Bitte bestätige die Einwilligung.</p>
      )}

      {serverError && <p className="text-sm text-warn">{serverError}</p>}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Wird gesendet…" : "Platz sichern"}
      </Button>
    </form>
  );
}
