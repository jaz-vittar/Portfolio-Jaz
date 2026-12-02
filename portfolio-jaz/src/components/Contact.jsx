import { useState } from 'react';
import { links } from '../data/portfolio';
import SectionTitle from './SectionTitle';
import Icon from './Icon';
import '../styles/sections/contact.css';

const socials = [
  { icon: 'github', label: 'GitHub', href: links.github },
  { icon: 'linkedin', label: 'LinkedIn', href: links.linkedin },
  { icon: 'mail', label: 'Email', copy: links.email },
  { icon: 'instagram', label: 'Instagram', href: links.instagram },
];

// Botón "Email": copia el mail al portapapeles y muestra "¡Copiado!" por 2 segundos
function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Si el navegador no deja copiar, abre el programa de correo
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      className={`social social-copy${copied ? ' is-copied' : ''}`}
      onClick={copy}
      aria-label={copied ? 'Email copiado' : `Copiar email: ${email}`}
    >
      <Icon name={copied ? 'check' : 'mail'} size={22} />
      <span aria-live="polite">{copied ? '¡Copiado!' : 'Email'}</span>    </button>
  );
}

export default function Contact() {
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
          <SectionTitle number="06" title="Contacto">
            ¿Tenés una idea o proyecto en mente? <em className="contact-em">Hablemos.</em>
          </SectionTitle>
          <div className="socials">
            {socials.map((s) =>
              s.copy ? (
                <CopyEmailButton key={s.icon} email={s.copy} />
              ) : (
                <a key={s.icon} href={s.href} className="social" target="_blank" rel="noreferrer">
                  <Icon name={s.icon} size={22} /> {s.label}
                </a>
              )
            )}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Nombre
              <input name="nombre" type="text" placeholder="Tu nombre" required value={form.nombre} onChange={handleChange} />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="tu@email.com" required value={form.email} onChange={handleChange} />
            </label>
          </div>
          <label>
            <span>Asunto <span className="form-optional">(opcional)</span></span>
            <input name="asunto" type="text" placeholder="Ej: Propuesta de trabajo" maxLength="80" value={form.asunto} onChange={handleChange} />
          </label>
          <label>
            Mensaje
            <textarea name="mensaje" rows="5" placeholder="Contame sobre tu idea…" required value={form.mensaje} onChange={handleChange} />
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
            {status === 'sending' ? 'Enviando…' : 'Enviame un mensaje →'}
          </button>
          {status === 'ok' && (
            <p className="form-status form-status-ok" role="status">¡Gracias! Tu mensaje llegó, te respondo pronto.</p>
          )}
          {status === 'error' && (
            <p className="form-status form-status-error" role="alert">
              No se pudo enviar. Probá de nuevo o escribime a <a href={`mailto:${links.email}`}>{links.email}</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
