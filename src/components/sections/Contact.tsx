import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { siteConfig } from "../../config/site";

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  honeypot: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  honeypot: "",
};

interface ContactProps {
  compact?: boolean;
}

export default function Contact({ compact: _compact }: ContactProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) newErrors.name = "Required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Valid email required";
    }
    if (!form.subject.trim()) newErrors.subject = "Required";
    if (form.message.trim().length < 10) newErrors.message = "Min 10 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.honeypot || !validate()) return;

    setStatus("loading");
    try {
      await emailjs.send(
        siteConfig.emailjs.serviceId,
        siteConfig.emailjs.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
          to_email: siteConfig.email,
        },
        siteConfig.emailjs.publicKey
      );
      setStatus("success");
      setForm(initialForm);
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-900";

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-2 space-y-4">
        <div className="card flex gap-3">
          <FaEnvelope className="mt-0.5 h-4 w-4 text-primary shrink-0" />
          <div>
            <p className="text-xs text-slate-500">Email</p>
            <a href={`mailto:${siteConfig.email}`} className="text-sm font-medium hover:text-primary">
              {siteConfig.email}
            </a>
          </div>
        </div>
        <div className="card flex gap-3">
          <FaPhone className="mt-0.5 h-4 w-4 text-primary shrink-0" />
          <div>
            <p className="text-xs text-slate-500">Phone</p>
            <p className="text-sm font-medium">{siteConfig.phone}</p>
          </div>
        </div>
        <div className="card flex gap-3">
          <FaMapMarkerAlt className="mt-0.5 h-4 w-4 text-primary shrink-0" />
          <div>
            <p className="text-xs text-slate-500">Location</p>
            <p className="text-sm font-medium">{siteConfig.location}</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card lg:col-span-3 space-y-4" noValidate>
        <input
          type="text"
          name="honeypot"
          value={form.honeypot}
          onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1 block text-xs font-medium">Name *</label>
            <input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-xs font-medium">Email *</label>
            <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="mb-1 block text-xs font-medium">Phone</label>
            <input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label htmlFor="subject" className="mb-1 block text-xs font-medium">Subject *</label>
            <input id="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={inputClass} />
            {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-xs font-medium">Message *</label>
          <textarea id="message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} />
          {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
        </div>

        <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto">
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && <p className="text-sm text-green-600">Message sent successfully.</p>}
        {status === "error" && <p className="text-sm text-red-500">Failed to send. Try emailing directly.</p>}
      </form>
    </div>
  );
}
