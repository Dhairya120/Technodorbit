"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Mail, MessageSquare } from "lucide-react";
import { SERVICE_DETAIL_PAGES } from "@/lib/innerPages";
import { FOOTER_BRAND } from "@/lib/closing";

const WHATSAPP_URL_BASE = "https://wa.me/919687567294?text=";

export function ContactConsultationForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? "";

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState<"India" | "International">("India");
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    initialService ? [initialService] : []
  );
  const [details, setDetails] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedServices((prev) =>
        prev.includes(initialService) ? prev : [...prev, initialService]
      );
    }
  }, [initialService]);

  const toggleService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  const buildBriefText = () => {
    const chosen =
      selectedServices.length > 0
        ? selectedServices.join(", ")
        : "General Digital Consultation";
    return [
      `Project Inquiry — Techno Dorbit`,
      ``,
      `Name: ${name.trim() || "Not specified"}`,
      `Business / Company: ${company.trim() || "Not specified"}`,
      `Email: ${email.trim() || "Not provided"}`,
      `Phone / WhatsApp: ${phone.trim() || "Not provided"}`,
      `Client Location: ${region}`,
      `Interested Services: ${chosen}`,
      ``,
      `Project Goals & Notes:`,
      details.trim() || "Please share initial consultation availability.",
    ].join("\n");
  };

  const validate = () => {
    if (!name.trim()) {
      setErrorMsg("Please enter your name so we know how to address you.");
      return false;
    }
    if (!email.trim() && !phone.trim()) {
      setErrorMsg("Please provide an email address or phone/WhatsApp number.");
      return false;
    }
    setErrorMsg(null);
    return true;
  };

  const handleOpenEmail = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedServices[0] ?? "Techno Dorbit Consultation"} — ${name.trim()}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${FOOTER_BRAND.email}?subject=${subject}&body=${body}`;
  };

  const handleOpenWhatsApp = () => {
    if (!validate()) return;
    const url = `${WHATSAPP_URL_BASE}${encodeURIComponent(buildBriefText())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyBrief = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setErrorMsg("Copy failed cleanly — please copy manually or use Email / WhatsApp below.");
    }
  };

  return (
    <form
      onSubmit={handleOpenEmail}
      noValidate
      className="relative overflow-hidden rounded-[26px] border border-[#00D9FF]/20 bg-[#0B1220] p-6 shadow-[0_24px_60px_rgba(3,7,18,0.75)] sm:p-8"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#00D9FF]/55 to-transparent"
      />

      <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[#F4F8FF] sm:text-[26px]">
        Share your project brief
      </h2>
      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#F4F8FF]/62">
        Select the services you need and send directly via Email or WhatsApp.
      </p>

      {/* Services multi-select chips */}
      <div className="mt-6">
        <label className="block text-[13px] font-medium text-[#F4F8FF]/84">
          Services you are looking for
        </label>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {SERVICE_DETAIL_PAGES.map((service) => {
            const active = selectedServices.includes(service.name);
            return (
              <button
                key={service.slug}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(service.name)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-200 ${
                  active
                    ? "border border-[#00D9FF]/60 bg-[#00D9FF]/15 text-[#00D9FF]"
                    : "border border-[#F4F8FF]/12 bg-[#070B13] text-[#F4F8FF]/70 hover:border-[#F4F8FF]/30 hover:text-[#F4F8FF]"
                }`}
              >
                {service.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Location selector */}
      <div className="mt-5">
        <label className="block text-[13px] font-medium text-[#F4F8FF]/84">
          Business region
        </label>
        <div className="mt-2 inline-flex rounded-full border border-[#F4F8FF]/12 bg-[#070B13] p-1">
          {(["India", "International"] as const).map((loc) => {
            const active = region === loc;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => setRegion(loc)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? "bg-[#F4F8FF] text-[#070B13]"
                    : "text-[#F4F8FF]/65 hover:text-[#F4F8FF]"
                }`}
              >
                {loc}
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Inputs */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[13px] font-medium text-[#F4F8FF]/84"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Patel"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#F4F8FF]/12 bg-[#070B13] px-3.5 text-[14.5px] text-[#F4F8FF] placeholder:text-[#F4F8FF]/35 focus:border-[#00D9FF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-[13px] font-medium text-[#F4F8FF]/84"
          >
            Business / Company Name
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#F4F8FF]/12 bg-[#070B13] px-3.5 text-[14.5px] text-[#F4F8FF] placeholder:text-[#F4F8FF]/35 focus:border-[#00D9FF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[13px] font-medium text-[#F4F8FF]/84"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#F4F8FF]/12 bg-[#070B13] px-3.5 text-[14.5px] text-[#F4F8FF] placeholder:text-[#F4F8FF]/35 focus:border-[#00D9FF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[13px] font-medium text-[#F4F8FF]/84"
          >
            Phone / WhatsApp Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="mt-1.5 h-11 w-full rounded-xl border border-[#F4F8FF]/12 bg-[#070B13] px-3.5 text-[14.5px] text-[#F4F8FF] placeholder:text-[#F4F8FF]/35 focus:border-[#00D9FF] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-details"
          className="block text-[13px] font-medium text-[#F4F8FF]/84"
        >
          Project Details &amp; Goals
        </label>
        <textarea
          id="contact-details"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us briefly what you want to build, redesign or promote..."
          className="mt-1.5 w-full rounded-xl border border-[#F4F8FF]/12 bg-[#070B13] p-3.5 text-[14.5px] leading-[1.6] text-[#F4F8FF] placeholder:text-[#F4F8FF]/35 focus:border-[#00D9FF] focus:outline-none"
        />
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-2.5 text-[13.5px] text-amber-200"
        >
          {errorMsg}
        </p>
      )}

      {/* Action Buttons */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F4F8FF] px-6 text-[14.5px] font-medium text-[#070B13] shadow-[0_12px_30px_rgba(3,7,18,0.45)] transition-colors duration-200 hover:bg-[#00D9FF]"
        >
          <Mail className="size-4" aria-hidden="true" />
          <span>Send via Email App</span>
        </button>

        <button
          type="button"
          onClick={handleOpenWhatsApp}
          className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#00E6B8]/40 bg-[#00E6B8]/10 px-5 text-[14.5px] font-medium text-[#00E6B8] transition-colors duration-200 hover:bg-[#00E6B8]/20"
        >
          <MessageSquare className="size-4" aria-hidden="true" />
          <span>Send on WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleCopyBrief}
          className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#F4F8FF]/14 bg-[#070B13] px-4.5 text-[13.5px] font-medium text-[#F4F8FF]/82 transition-colors duration-200 hover:border-[#00D9FF]/40 hover:text-[#F4F8FF]"
        >
          {copied ? (
            <>
              <Check className="size-4 text-[#00E6B8]" aria-hidden="true" />
              <span className="text-[#00E6B8]">Brief Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-4" aria-hidden="true" />
              <span>Copy Brief</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
