import { useState } from 'react';
import { links } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import Icon from './Icon';
import useLang from '../i18n/useLang';
import '../styles/sections/contact.css';

export default function Contact() {
  const { t } = useLang();

  // WhatsApp abre un chat con un mensaje inicial ya escrito (en el idioma de la página)
  const waText = t(
    '¡Hola Jazmín! Vi tu portfolio y quería contactarte.',
    'Hi Jazmín! I saw your portfolio and wanted to get in touch.'
  );
  const socials = [
    { icon: 'github', label: 'GitHub', href: links.github },
    { icon: 'linkedin', label: 'LinkedIn', href: links.linkedin },
    { icon: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${links.whatsapp}?text=${encodeURIComponent(waText)}` },
    { icon: 'instagram', label: 'Instagram', href: links.instagram },
  ];

  const emptyForm = { nombre: '', email: '', asunto: '', mensaje: '', _honey: '' };
  const [form, setForm] = useState(emptyForm);
  // 'idle' | 'sending' | 'ok' | 'error'
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Envía el mensaje con FormSubmit (formsubmit.co), que lo reenvía a links.email.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Siempre empieza con "Portfolio —" para poder filtrarlo en Gmail
    const asunto = form.asunto.trim();
    const subject = asunto
      ? `Portfolio — ${asunto} (${form.nombre})`
      : `Portfolio — Contacto de ${form.nombre}`;
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${links.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          nombre: form.nombre,
          email: form.email, // FormSubmit lo usa como "responder a"
          asunto: asunto || '(sin asunto)',
          mensaje: form.mensaje,
          _subject: subject,
          _template: 'table',
          _honey: form._honey, // campo trampa anti-spam
        }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message);
      setStatus('ok');
      setForm(emptyForm);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contacto" className="section">
      <div className="container section-split">
        <div className="contact-info">
          <SectionTitle number="06" title={t('Contacto', 'Contact')}>
            {t('¿Tenés una idea o proyecto en mente?', 'Have an idea or project in mind?')}{' '}
            <em className="contact-em">{t('Hablemos.', "Let's talk.")}</em>
          </SectionTitle>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.icon} href={s.href} className="social" target="_blank" rel="noreferrer">
                <Icon name={s.icon} size={22} /> {s.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              {t('Nombre', 'Name')}
              <input name="nombre" type="text" placeholder={t('Tu nombre', 'Your name')} required value={form.nombre} onChange={handleChange} />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder={t('tu@email.com', 'you@email.com')} required value={form.email} onChange={handleChange} />
            </label>
          </div>
          <label>
            <span>
              {t('Asunto', 'Subject')} <span className="form-optional">({t('opcional', 'optional')})</span>
            </span>
            <input name="asunto" type="text" placeholder={t('Ej: Propuesta de trabajo', 'E.g. Job opportunity')} maxLength="80" value={form.asunto} onChange={handleChange} />
          </label>
          <label>
            {t('Mensaje', 'Message')}
            <textarea name="mensaje" rows="5" placeholder={t('Contame sobre tu idea…', 'Tell me about your idea…')} required value={form.mensaje} onChange={handleChange} />
          </label>
          {/* Campo oculto: las personas no lo ven, los bots de spam sí lo completan */}
          <input
            type="text"
            name="_honey"
            value={form._honey}
            onChange={handleChange}
            className="form-honey"
            tabIndex="-1"
            autoComplete="off"
            aria-hidden="true"
          />
          <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? t('Enviando…', 'Sending…') : t('Enviame un mensaje →', 'Send me a message →')}
          </button>
          {status === 'ok' && (
            <p className="form-status form-status-ok" role="status">
              {t('¡Gracias! Tu mensaje llegó, te respondo pronto.', "Thanks! Your message was sent — I'll get back to you soon.")}
            </p>
          )}
          {status === 'error' && (
            <p className="form-status form-status-error" role="alert">
              {t('No se pudo enviar. Probá de nuevo o escribime a', "Your message couldn't be sent. Please try again or email me at")}{' '}
              <a href={`mailto:${links.email}`}>{links.email}</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
