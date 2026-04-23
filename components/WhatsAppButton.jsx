export default function WhatsAppButton() {
  const phone = '33600000000';
  const message = encodeURIComponent("Bonjour, je souhaite en savoir plus sur English on my way.");
  return (
    <a
      className="wa-float"
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
    >
      <i className="fa-brands fa-whatsapp"></i>
    </a>
  );
}
