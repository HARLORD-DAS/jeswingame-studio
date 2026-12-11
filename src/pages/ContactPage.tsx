import { Globe, Mail, MapPin, MessageSquare, Phone, Share2 } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';

export function ContactPage() {
  return (
    <div className="bg-[#F3F7FC]/60 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            Get in Touch
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-[#102A43] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#486581] sm:text-base">
            Have questions about the Jeswin Game Studio storefront showcase? Send us a message using the validated contact form below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Form Card */}
          <div className="rounded-3xl border border-[#DCE6F2] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="mb-1 text-xl font-bold text-[#102A43]">Send a Message</h2>
            <p className="mb-6 text-xs text-[#627D98]">
              Frontend form validation demonstration — all required fields are verified before submission.
            </p>
            <ContactForm />
          </div>

          {/* Business Contact Placeholders */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#DCE6F2] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-xl font-bold text-[#102A43]">Studio Contact Information</h2>
              <p className="mt-1 text-xs text-[#627D98]">
                Placeholder contact details for demonstration purposes only.
              </p>

              <dl className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F7FC] text-[#2563EB]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#486581]">
                      Email Address
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#102A43]">
                      [Business Email Placeholder]
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F7FC] text-[#2563EB]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#486581]">
                      Phone Support
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#102A43]">
                      [Business Phone Number Placeholder]
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F7FC] text-[#2563EB]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#486581]">
                      Studio Office
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#102A43]">
                      [Studio Office Address Placeholder]
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl border border-[#DCE6F2] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-lg font-bold text-[#102A43]">Social Channels (Placeholders)</h2>
              <p className="mt-1 text-xs text-[#627D98]">
                Placeholder links representing future studio community profiles.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {[
                  { label: 'Community Hub (Placeholder)', icon: Globe },
                  { label: 'Forum & Chat (Placeholder)', icon: MessageSquare },
                  { label: 'Studio Updates (Placeholder)', icon: Share2 },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href="#social-placeholder"
                      onClick={(e) => e.preventDefault()}
                      aria-label={social.label}
                      title={social.label}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6F2] bg-[#F3F7FC] px-4 py-2.5 text-xs font-semibold text-[#102A43] transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
