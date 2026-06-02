import SectionHeader from "@/components/SectionHeader";

export default function ContactPage() {
  return (
    <div className="page">
      <SectionHeader
        title="Contact / Support"
        subtitle="Send a question to the support team or request help with your workspace."
      />
      <section className="contact-grid">
        <form className="contact-form">
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea rows="5" placeholder="How can we help?" />
          </label>
          <button className="button primary" type="button">Send Message</button>
        </form>
        <div className="support-card">
          <h2>Support Options</h2>
          <p>Email: support@remoteworkspace.com</p>
          <p>Response time: within 24 hours</p>
          <p>Help center: guides, FAQs, and workspace tutorials</p>
        </div>
      </section>
    </div>
  );
}
