import { ArrowUpRight, MapPin, Send, Sparkles } from 'lucide-react';

export function Contact() {
  return <section className="section contact-section" id="contacto"><div className="page-rail contact-grid"><div className="contact-intro">
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 16px",
        borderRadius: 999,
        background: 'rgba(0, 135, 61, 0.1)',
        border: '1px solid rgba(0, 135, 61, 0.2)',
        color: '#00873d',
        fontWeight: 700,
        fontSize: "0.85rem",
        letterSpacing: "0.06em",
        backdropFilter: "blur(6px)",
      }}
    >
      <Sparkles size={14} aria-hidden="true" /> 06 / ATENCIÓN Y CONTACTO
    </span>
    <h2>Hagamos que<br />algo bueno <em>circule.</em></h2><p>¿Quieres conocer nuestras rutas, solicitar información sobre tarifas o crear una alianza? Estamos listos para escucharte.</p><div className="contact-location"><MapPin size={21} /><div><strong>Encuéntranos en</strong><span>Calle 12C #9-80 Local 1, Montería – Córdoba<br />Con alcance nacional</span></div></div><a className="contact-top-link" href="#inicio">Volver arriba <ArrowUpRight size={17} /></a></div><div className="contact-form-wrap"><h3>Escríbenos</h3><p>Completa el formulario y nos pondremos en contacto contigo.</p><form onSubmit={event => event.preventDefault()}><fieldset disabled className="form-fieldset"><div className="form-row"><label>Nombre completo <span>*</span><input name="name" type="text" placeholder="Tu nombre" required maxLength={120} /></label><label>Correo electrónico <span>*</span><input name="email" type="email" placeholder="tucorreo@ejemplo.com" required /></label></div><div className="form-row"><label>Teléfono<input name="phone" type="tel" placeholder="Tu número de contacto" maxLength={30} /></label><label>Asunto <span>*</span><input name="subject" type="text" placeholder="¿En qué podemos ayudarte?" required maxLength={120} /></label></div><label>Mensaje <span>*</span><textarea name="message" placeholder="Cuéntanos un poco más..." rows={4} required maxLength={3000} /></label><div className="form-bottom"><span>Los campos marcados con * son obligatorios.</span><button type="submit" disabled>Enviar mensaje <Send size={17} /></button></div></fieldset><p className="form-status notice" role="status">El formulario de contacto no está disponible por el momento.</p></form></div></div></section>;
}
