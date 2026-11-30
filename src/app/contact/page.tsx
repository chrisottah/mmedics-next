import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | The Mystic Medics" };

export default function Contact() {
  return (
    <>
      <PageHero title="Contact" lead="Questions, speaking invitations and enrolment enquiries all start here." />
      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4 text-text/75">
          <p>[Placeholder] Email address, phone or WhatsApp number, and the usual response time.</p>
          <p>For speaking invitations, choose that topic in the form and include the date, place and audience.</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
