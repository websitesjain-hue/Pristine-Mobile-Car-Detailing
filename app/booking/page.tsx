"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PageHeadline } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { servicesData } from "@/data/servicesData";

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  vehicleType: string;
  notes: string;
}

const timeSlots = (() => {
  const slots: string[] = [];
  for (let h = 8; h <= 18; h++) {
    for (let m = 0; m < 60; m += 30) {
      slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    }
  }
  return slots;
})();

type Stage = "form" | "loading" | "confirmed";

export default function BookingPage() {
  const [stage, setStage] = useState<Stage>("form");
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTime: "",
      service: "",
      vehicleType: "",
      notes: ""
    }
  });

  const onSubmit = async (data: FormValues) => {
    setStage("loading");
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(data);
    setStage("confirmed");
  };

  return (
    <main className="bg-void-black">
      <section className="pt-24 md:pt-32 pb-12">
        <Container>
          <span className="mono-label-bright">[ STUDIO BOOKING ]</span>
          <PageHeadline className="mt-8">
            Book a
            <br />
            <span className="font-thin italic">studio day.</span>
          </PageHeadline>
          <p className="editorial-body mt-10">
            We confirm every booking by hand within one business day. Fill in
            the brief — date, vehicle, service — and we'll respond with
            availability and a fixed quote.
          </p>
        </Container>
      </section>

      <section className="pb-32 md:pb-48">
        <Container>
          <div className="border border-border">
            <AnimatePresence mode="wait">
              {stage === "form" && (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="p-8 md:p-14"
                >
                  <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                    <Field label="Full name" error={errors.fullName?.message}>
                      <input
                        type="text"
                        autoComplete="name"
                        {...register("fullName", { required: "Required" })}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Email" error={errors.email?.message}>
                      <input
                        type="email"
                        autoComplete="email"
                        {...register("email", {
                          required: "Required",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email"
                          }
                        })}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Phone" error={errors.phone?.message}>
                      <input
                        type="tel"
                        autoComplete="tel"
                        {...register("phone", {
                          required: "Required",
                          minLength: { value: 8, message: "Too short" }
                        })}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Vehicle type" error={errors.vehicleType?.message}>
                      <input
                        type="text"
                        placeholder="2022 BMW M3"
                        {...register("vehicleType", { required: "Required" })}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Preferred date" error={errors.preferredDate?.message}>
                      <input
                        type="date"
                        {...register("preferredDate", { required: "Required" })}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Preferred time" error={errors.preferredTime?.message}>
                      <select
                        {...register("preferredTime", { required: "Required" })}
                        className={inputClass}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select a slot
                        </option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field
                      label="Service"
                      error={errors.service?.message}
                      className="md:col-span-2"
                    >
                      <select
                        {...register("service", { required: "Required" })}
                        className={inputClass}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {servicesData.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name} — from ${s.startingPrice}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field
                      label="Special requests"
                      error={errors.notes?.message}
                      className="md:col-span-2"
                    >
                      <textarea
                        rows={5}
                        placeholder="Anything we should know — paint correction history, specific concerns, drop-off windows."
                        {...register("notes")}
                        className={`${inputClass} resize-y`}
                      />
                    </Field>
                  </div>

                  <div className="mt-12 flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-center md:justify-between">
                    <p className="mono-label">
                      [ ALL BOOKINGS CONFIRMED BY HAND ]
                    </p>
                    <Button type="submit" variant="primary" size="xl">
                      Submit booking →
                    </Button>
                  </div>
                </motion.form>
              )}

              {stage === "loading" && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[560px] items-center justify-center p-14"
                >
                  <div className="text-center">
                    <p className="mono-label-bright">[ SENDING ]</p>
                    <p
                      className="mt-8 font-display font-black uppercase text-cream"
                      style={{
                        fontSize: "clamp(40px, 5vw, 72px)",
                        lineHeight: 0.9
                      }}
                    >
                      Routing your brief
                      <br />
                      to the studio.
                    </p>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.2, ease: "linear" }}
                      style={{ transformOrigin: "left" }}
                      className="mx-auto mt-10 h-px w-64 bg-acid-green"
                    />
                  </div>
                </motion.div>
              )}

              {stage === "confirmed" && submitted && (
                <Confirmation data={submitted} onAgain={() => setStage("form")} />
              )}
            </AnimatePresence>
          </div>
        </Container>
      </section>
    </main>
  );
}

const inputClass =
  "w-full border border-border bg-transparent px-4 py-4 font-light text-[16px] text-cream placeholder:text-smoke focus:border-acid-green focus:outline-none";

function Field({
  label,
  error,
  children,
  className
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="mono-label-bright">{label}</span>
      <div className="mt-3">{children}</div>
      {error && (
        <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-acid-green">
          {error}
        </span>
      )}
    </label>
  );
}

function Confirmation({
  data,
  onAgain
}: {
  data: FormValues;
  onAgain: () => void;
}) {
  return (
    <motion.div
      key="confirmed"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="p-8 md:p-14"
    >
      <span className="mono-label-bright">[ CONFIRMED ]</span>
      <h2
        className="mt-8 font-display font-black uppercase text-cream"
        style={{
          fontSize: "clamp(48px, 7vw, 96px)",
          lineHeight: 0.88,
          letterSpacing: "-0.02em"
        }}
      >
        See you
        <br />
        <span className="text-acid-green">in the bay.</span>
      </h2>
      <p className="editorial-body mt-10">
        We'll email a fixed quote and bay confirmation within one business day.
        Studio address and parking notes attached to the confirmation.
      </p>

      <dl className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
        <DetailRow label="Name" value={data.fullName} />
        <DetailRow label="Email" value={data.email} />
        <DetailRow label="Phone" value={data.phone} />
        <DetailRow label="Vehicle" value={data.vehicleType} />
        <DetailRow label="Date" value={data.preferredDate} />
        <DetailRow label="Time" value={data.preferredTime} />
        <DetailRow label="Service" value={data.service} full />
        {data.notes && <DetailRow label="Notes" value={data.notes} full />}
      </dl>

      <div className="mt-12 flex flex-wrap gap-4">
        <Button variant="primary" size="lg" onClick={onAgain}>
          Book another →
        </Button>
        <a href="/">
          <Button variant="outline" size="lg">
            Back to home
          </Button>
        </a>
      </div>
    </motion.div>
  );
}

function DetailRow({
  label,
  value,
  full = false
}: {
  label: string;
  value: string;
  full?: boolean;
}) {
  return (
    <div className={`bg-void-black p-7 ${full ? "sm:col-span-2" : ""}`}>
      <dt className="mono-label-bright">{label}</dt>
      <dd
        className="mt-4 font-display font-extrabold uppercase text-cream"
        style={{ fontSize: "clamp(20px, 1.8vw, 28px)", lineHeight: 1 }}
      >
        {value}
      </dd>
    </div>
  );
}
