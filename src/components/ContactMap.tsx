/** Embedded Google Map pointing at the office location. */
export default function ContactMap() {
  return (
    <section className="contact-map">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.782126615035!2d75.7530104!3d26.8778562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db535cf08eae3%3A0xe6b8a4ff5e9e42b7!2s11%2F70%2C%20Madhyam%20Marg%2C%20Mansarovar%2C%20Jaipur%2C%20Rajasthan%20302020!5e0!3m2!1sen!2sin!4v1700000000000"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Maitrii Infotech Location"
      />
    </section>
  );
}
