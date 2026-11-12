import { useState } from "react";
import {
  ArrowRight,
  CheckCircle,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import UniCorne from "@/assets/unicorn.png";
import { CustomSelect } from "../components/ui/custom-select";

const developmentOptions = [
  { value: "website-or-shop", label: "Website or shop" },
  { value: "app-mobile", label: "Mobile app" },
  { value: "software-saas", label: "Software (SaaS)" },
  { value: "custom-development", label: "Custom development" },
];

const contactMethods = [
  { value: "email", label: "Email" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "no-preference", label: "No preference" },
];

const emptyForm = {
  topic: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  contactMethod: "",
  niche: "",
};

const inputClass =
  "min-h-12 w-full rounded-lg border border-white/20 bg-[#0f1311] px-4 py-3 text-base text-white placeholder:text-white/45 outline-none transition-colors focus:border-[#bafc0c] focus:ring-1 focus:ring-[#bafc0c]";
const labelClass =
  "mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-white";

function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serviceType, setServiceType] = useState("development");

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    // The existing page uses a simulated submission until a form endpoint is connected.
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData(emptyForm);
      }, 3000);
    }, 1500);
  };

  return (
    <main id="Contact" className="w-full min-h-screen overflow-hidden">
      <Seo
        title="Contact Us"
        description="Get in touch with Stallion Advertising today to discuss lead generation and custom development."
        keywords={["contact", "get in touch", "Stallion Advertising"]}
        path="/contact-us"
      />

      <div className="mx-auto max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:pt-36">
        <header className="grid gap-5 border-b border-white/20 pb-9 sm:pb-11 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:items-end lg:gap-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
              Contact / Stallion Advertising
            </p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)] font-black leading-[0.98] tracking-tight text-white">
              Tell us what you want to
              <span className="block text-[#bafc0c]">grow or build.</span>
            </h1>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-white sm:text-lg">
            Share a few details about your project or campaign. We’ll help you
            find the right next step.
          </p>
        </header>

        <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.75fr)] lg:items-start lg:gap-8">
          <section className="min-w-0 rounded-xl border border-white/15 bg-[#151a17]/90 p-5 sm:p-8 lg:p-10">
            <div className="mb-7 border-b border-white/15 pb-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
                Start here
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Tell us about your plans.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white sm:text-base">
                Choose a service and leave your contact details below.
              </p>
            </div>

            <fieldset className="mb-6">
              <legend className={labelClass}>What can we help with?</legend>
              <div className="grid grid-cols-2 gap-2 rounded-lg border border-white/15 bg-[#0f1311] p-1">
                {[
                  { value: "development", label: "Development" },
                  { value: "lead-generation", label: "Lead generation" },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={serviceType === option.value}
                    onClick={() => setServiceType(option.value)}
                    className={`min-h-11 rounded-md px-2 py-2 text-sm font-semibold leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c] sm:px-4 ${
                      serviceType === option.value
                        ? "bg-[#bafc0c] text-[#0a0c0d]"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <form onSubmit={handleSubmit} className="space-y-5">
              {serviceType === "development" ? (
                <div>
                  <label className={labelClass}>What would you like to build?</label>
                  <CustomSelect
                    name="topic"
                    value={formData.topic}
                    onChange={handleInputChange}
                    options={developmentOptions}
                    placeholder="Choose a project type"
                  />
                </div>
              ) : (
                <div>
                  <label htmlFor="contact-niche" className={labelClass}>
                    Tell us about your business
                  </label>
                  <textarea
                    id="contact-niche"
                    name="niche"
                    value={formData.niche}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className={`${inputClass} resize-y`}
                    placeholder="What do you sell, and who do you want to reach?"
                  />
                </div>
              )}

              <div className="border-t border-white/15 pt-5">
                <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-white">
                  Your details
                </h3>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="contact-first-name" className={labelClass}>First name</label>
                  <input id="contact-first-name" type="text" name="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleInputChange} required className={inputClass} />
                </div>
                <div className="min-w-0">
                  <label htmlFor="contact-last-name" className={labelClass}>Last name</label>
                  <input id="contact-last-name" type="text" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleInputChange} required className={inputClass} />
                </div>
                <div className="min-w-0">
                  <label htmlFor="contact-email" className={labelClass}>Email</label>
                  <input id="contact-email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleInputChange} required className={inputClass} />
                </div>
                <div className="min-w-0">
                  <label htmlFor="contact-phone" className={labelClass}>Phone</label>
                  <input id="contact-phone" type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleInputChange} required className={inputClass} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Preferred contact method</label>
                <CustomSelect
                  name="contactMethod"
                  value={formData.contactMethod}
                  onChange={handleInputChange}
                  options={contactMethods}
                  placeholder="Choose a contact method"
                />
              </div>

              <p className="text-sm leading-relaxed text-white">
                By submitting, you agree to our <Link to="/terms" className="underline underline-offset-4 hover:text-[#bafc0c]">terms</Link> and <Link to="/privacy" className="underline underline-offset-4 hover:text-[#bafc0c]">privacy policy</Link>.
              </p>

              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className={`inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-wait sm:w-auto sm:px-7 sm:text-base ${
                  isSubmitted
                    ? "bg-[#608923] text-white"
                    : "bg-[#bafc0c] text-[#0a0c0d] hover:bg-[#d2ff59]"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-[#0a0c0d] border-t-transparent" aria-hidden="true" />
                    Sending…
                  </>
                ) : isSubmitted ? (
                  <>
                    <CheckCircle className="size-5" aria-hidden="true" />
                    Message sent
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden="true" />
                    Send message
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </section>

          <aside className="min-w-0 rounded-xl border border-white/15 bg-white/[0.025] p-5 sm:p-7">
            <div className="flex items-center gap-3 border-b border-white/15 pb-5">
              <img src={UniCorne} alt="" className="size-10 shrink-0 object-contain" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#bafc0c]">Direct contact</p>
                <h2 className="mt-1 text-lg font-bold leading-tight text-white">Stallion Advertising</h2>
              </div>
            </div>

            <div className="divide-y divide-white/15">
              <a href="mailto:advertisingstallion@gmail.com" className="flex min-w-0 gap-3 py-5 text-sm text-white transition-colors hover:text-[#bafc0c] sm:text-base">
                <Mail className="mt-0.5 size-4 shrink-0 text-[#bafc0c]" aria-hidden="true" />
                <span className="break-all">advertisingstallion@gmail.com</span>
              </a>
              <a href="tel:+212649557449" className="flex gap-3 py-5 text-sm text-white transition-colors hover:text-[#bafc0c] sm:text-base">
                <Phone className="mt-0.5 size-4 shrink-0 text-[#bafc0c]" aria-hidden="true" />
                +212 649-557449
              </a>
              <div className="flex gap-3 py-5 text-sm leading-relaxed text-white sm:text-base">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#bafc0c]" aria-hidden="true" />
                <span>MOHAMED SMIHA<br />20000 Casablanca</span>
              </div>
            </div>

            <div className="border-t border-white/15 pt-5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#bafc0c]">Follow our work</p>
              <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-white">
                <a href="https://www.instagram.com/stallion_advertising/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[#bafc0c]">
                  <Instagram className="size-4" aria-hidden="true" /> Instagram
                </a>
                <a href="https://www.linkedin.com/company/stallionadvertising/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[#bafc0c]">
                  <Linkedin className="size-4" aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </div>

            <div className="mt-6 border-t border-white/15 pt-5 text-sm leading-relaxed text-white">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#bafc0c]">Business registration</p>
              <p className="mt-3">KVK: 70650829</p>
              <p>BTW: NL002428992B35</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Contact;
