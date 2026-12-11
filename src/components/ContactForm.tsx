import { CheckCircle2, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#DCE6F2] bg-[#F3F7FC] p-8 text-center">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#2563EB] shadow-xs">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-[#102A43]">Message Validated (Demo)</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#486581]">
          Thank you for reaching out to Jeswin Game Studio. Your inquiry passed frontend validation cleanly. Since this is a frontend demonstration, no external email was dispatched.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#102A43]">
            Name <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Your full name"
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#102A43] placeholder-[#627D98] focus:outline-none focus:ring-2 ${
              errors.name
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-[#DCE6F2] focus:border-[#2563EB] focus:ring-[#60A5FA]/35'
            }`}
          />
          {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#102A43]">
            Email <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="you@example.com"
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#102A43] placeholder-[#627D98] focus:outline-none focus:ring-2 ${
              errors.email
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-[#DCE6F2] focus:border-[#2563EB] focus:ring-[#60A5FA]/35'
            }`}
          />
          {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-[#102A43]">
          Subject <span className="text-[#2563EB]">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          value={form.subject}
          onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
          placeholder="Catalogue inquiry, feedback, or support topic"
          className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#102A43] placeholder-[#627D98] focus:outline-none focus:ring-2 ${
            errors.subject
              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
              : 'border-[#DCE6F2] focus:border-[#2563EB] focus:ring-[#60A5FA]/35'
          }`}
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.subject}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-[#102A43]">
          Message <span className="text-[#2563EB]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          placeholder="Write your message here..."
          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#102A43] placeholder-[#627D98] focus:outline-none focus:ring-2 ${
            errors.message
              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
              : 'border-[#DCE6F2] focus:border-[#2563EB] focus:ring-[#60A5FA]/35'
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1D4ED8]"
      >
        <Send className="h-4 w-4" />
        <span>Submit Message</span>
      </button>
    </form>
  );
}
