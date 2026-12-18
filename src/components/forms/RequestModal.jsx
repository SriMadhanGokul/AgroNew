import { useEffect, useState } from 'react';
import { Modal, isEmail, isPhone, useFormValidation } from '../ui/common.jsx';
import { submitForm } from '../../api/client.js';
import { useToast } from '../../context/ToastContext.jsx';

/**
 * Generic request form used for "Join a class", "Source / Partner" and "Register / Partner" on a category.
 * Validates client-side, then submits through api/client.js (mock until a backend is connected).
 */
export default function RequestModal({ open, onClose, title, endpoint, optionLabel, options, defaultOption, submitLabel = 'Send request', intro }) {
  const toast = useToast();
  const blank = { name: '', email: '', phone: '', option: defaultOption || '', message: '' };
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) setForm((f) => ({ ...f, option: defaultOption || f.option }));
  }, [open, defaultOption]);

  const { errors, validate, clearField, setErrors } = useFormValidation({
    name: (v) => (v.trim().length < 2 ? 'Enter your name.' : ''),
    email: (v) => (isEmail(v) ? '' : 'Enter a valid email address.'),
    phone: (v) => (!v || isPhone(v) ? '' : 'Enter a valid phone number.'),
    option: (v) => (v ? '' : `Choose a ${optionLabel.toLowerCase()}.`),
    message: (v) => (v.trim().length < 10 ? 'Tell us a little more (at least 10 characters).' : ''),
  });

  const change = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    clearField(e.target.name);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (Object.keys(validate(form)).length) return;
    setBusy(true);
    try {
      await submitForm(endpoint, form);
      toast.show('Thank you. Our team will get back to you shortly.');
      setForm(blank);
      setErrors({});
      onClose();
    } catch {
      toast.show('Could not send your request. Please try again.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={title}>
      {intro && <p className="-mt-2 mb-5 text-sm text-ink/70">{intro}</p>}
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" name="name" value={form.name} onChange={change} error={errors.name} autoComplete="name" />
          <Field label="Email" name="email" type="email" value={form.email} onChange={change} error={errors.email} autoComplete="email" />
          <Field label="Phone (optional)" name="phone" type="tel" value={form.phone} onChange={change} error={errors.phone} autoComplete="tel" placeholder="+91 98765 43210" />
          <div>
            <label htmlFor="option" className="label">{optionLabel}</label>
            <select id="option" name="option" value={form.option} onChange={change} aria-invalid={Boolean(errors.option)} className="input">
              <option value="">Select…</option>
              {options.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {errors.option && <p className="error-text">{errors.option}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="message" className="label">Message</label>
          <textarea id="message" name="message" rows={4} value={form.message} onChange={change} aria-invalid={Boolean(errors.message)} className="input" />
          {errors.message && <p className="error-text">{errors.message}</p>}
        </div>
        <button type="submit" disabled={busy} className="btn-forest w-full">{busy ? 'Sending…' : submitLabel}</button>
      </form>
    </Modal>
  );
}

function Field({ label, name, error, ...rest }) {
  return (
    <div>
      <label htmlFor={name} className="label">{label}</label>
      <input id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} className="input" {...rest} />
      {error && <p id={`${name}-error`} className="error-text">{error}</p>}
    </div>
  );
}
