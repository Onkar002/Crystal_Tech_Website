import React from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

const phones = ["+91 91681 69106", "+91 93736 13692"];
const emails = ["crystaltech83@gmail.com", "crystaltech13@gmail.com"];
const whatsappNumber = "919168169106";
const address =
  "Yogita Heights, SR No 8/3, Ground Floor, Near Yogesh Washing Centre, Benkar Mala, Pari Company Road, Dhayari, Pune, Maharashtra 411041";
const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28780.914173102898!2d73.78640477431644!3d18.44342350000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2957d74ee521f%3A0x15d981e97a25ce4c!2sCrystal%20Technology%20Pune!5e1!3m2!1sen!2sin!4v1798536060199!5m2!1sen!2sin";

const fields = [
  { name: "name", label: "Your Name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", required: false },
];

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-[#f7941d] focus:ring-2 focus:ring-[#f7941d]/30 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white";
const cardClass =
  "rounded-2xl border border-[#f7941d]/50 bg-white p-6 shadow-sm dark:bg-neutral-900 sm:p-8";

const InfoRow = ({ icon: Icon, title, children }) => (
  <div className="flex items-start gap-4">
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f7941d]/15 text-[#f7941d]">
      <Icon size={22} />
    </span>
    <div className="min-w-0">
      <h3 className="font-bold text-[#0f2157] dark:text-white">{title}</h3>
      <div className="mt-1 text-gray-600 dark:text-gray-300">{children}</div>
    </div>
  </div>
);

const Contact = () => {
  // Opens WhatsApp or the visitor's email app with the enquiry filled in
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "-"}`,
      "",
      data.get("message"),
    ].join("\n");

    if (event.nativeEvent.submitter?.value === "whatsapp") {
      window.open(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      window.location.href = `mailto:${emails[0]}?subject=${encodeURIComponent(
        "Website enquiry"
      )}&body=${encodeURIComponent(message)}`;
    }
  };

  return (
    <main className="theme-bg theme-text min-h-screen">
      <section className="border-b-4 border-[#f7941d] bg-[#0f2157] px-5 py-14 text-center text-white">
        <h1 className="text-3xl font-bold md:text-5xl">Contact Us</h1>
        <p className="mx-auto mt-4 max-w-xl text-blue-100">
          Have an industrial product requirement? Get in touch with our team.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-2">
        <div className={`${cardClass} space-y-7`}>
          <h2 className="text-2xl font-bold">Let’s Talk About Your Requirements</h2>

          <InfoRow icon={Phone} title="Phone">
            {phones.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="block hover:text-[#f7941d]">
                {phone}
              </a>
            ))}
          </InfoRow>

          <InfoRow icon={Mail} title="Email">
            {emails.map((email) => (
              <a key={email} href={`mailto:${email}`} className="block break-all hover:text-[#f7941d]">
                {email}
              </a>
            ))}
          </InfoRow>

          <InfoRow icon={MapPin} title="Address">
            <address className="not-italic leading-7">{address}</address>
          </InfoRow>
        </div>

        <form onSubmit={handleSubmit} className={`${cardClass} space-y-4`}>
          <h2 className="text-2xl font-bold">Send an Enquiry</h2>

          {fields.map(({ label, ...field }) => (
            <label key={field.name} className="block font-medium">
              {label}
              <input {...field} className={`${inputClass} mt-2`} />
            </label>
          ))}

          <label className="block font-medium">
            Message
            <textarea name="message" rows="4" required className={`${inputClass} mt-2 resize-y`} />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="submit"
              value="email"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#f7941d] py-3 font-bold text-[#0f2157] hover:bg-[#ffab47]"
            >
              <Send size={18} /> Send by Email
            </button>
            <button
              type="submit"
              value="whatsapp"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#0f2157] py-3 font-bold text-white hover:bg-[#1f3f94]"
            >
              <MessageCircle size={18} /> Send on WhatsApp
            </button>
          </div>
        </form>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="mb-5 text-2xl font-bold">Find Us</h2>
        <div className="h-72 overflow-hidden rounded-2xl border border-[#f7941d]/50 sm:h-96 lg:h-[450px]">
          <iframe
            src={mapUrl}
            title="Crystal Technology Pune on Google Maps"
            className="h-full w-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </main>
  );
};

export default Contact;