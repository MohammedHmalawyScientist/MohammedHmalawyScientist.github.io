/*
 * Contact form: validate, then hand the message to a delivery channel.
 *
 * A channel is a function that receives { name, message } and returns (or
 * resolves to) one of:
 *   { state: 'handoff', url }  opened another app; the visitor still has to press Send
 *   { state: 'sent' }          the message was really delivered
 * and throws if it cannot deliver.
 *
 * To add a website-native form later, add a channel to CHANNELS (for example
 * one that POSTs to your own endpoint and returns { state: 'sent' }) and select
 * it in js/config.js. Validation and feedback below stay the same.
 */
(function () {
  'use strict';

  const config = (window.SITE_CONFIG && window.SITE_CONFIG.contact) || {};

  /* ---------- Message and URL building ---------- */
  // Replace broken halves of emoji, which would make encodeURIComponent throw.
  const clean = (s) => String(s).replace(/\p{Surrogate}/gu, '\uFFFD').replace(/\r\n?/g, '\n').trim();

  const buildMessage = ({ name, message }) =>
    `Portfolio Website Inquiry\nName: ${clean(name)}\nMessage: ${clean(message)}`;

  function buildWhatsAppUrl(number, data) {
    if (!/^[1-9]\d{7,14}$/.test(number || '')) throw new Error('Invalid whatsappNumber in js/config.js');
    return `https://wa.me/${number}?text=${encodeURIComponent(buildMessage(data))}`;
  }

  /* ---------- Delivery channels ---------- */
  function openInNewTab(url) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  const CHANNELS = {
    whatsapp(data) {
      const url = buildWhatsAppUrl(config.whatsappNumber, data);
      openInNewTab(url);
      return { state: 'handoff', url };
    },
  };

  /* ---------- Form ---------- */
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('cf-status');
  const button = form.querySelector('[type="submit"]');

  const RULES = {
    name: 'Please enter your name.',
    message: 'Please write a short message.',
  };
  const fields = Object.keys(RULES);

  function validate(field) {
    const input = form.elements[field];
    const error = document.getElementById(`cf-${field}-error`);
    const ok = clean(input.value) !== '';
    input.closest('.field').classList.toggle('has-error', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    error.textContent = ok ? '' : RULES[field];
    return ok;
  }

  function setStatus(type, text, link) {
    status.className = `form-status is-${type}`;
    status.textContent = text;
    if (link) {
      const a = document.createElement('a');
      a.href = link.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = link.label;
      status.append(' ', a);
    }
  }

  // Clear an error as soon as the visitor fixes the field.
  fields.forEach((f) => form.elements[f].addEventListener('input', () => {
    if (form.elements[f].getAttribute('aria-invalid') === 'true' && validate(f)
      && !form.querySelector('[aria-invalid="true"]')) setStatus('idle', '');
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (fields.map(validate).includes(false)) {
      setStatus('error', 'Please complete the highlighted fields.');
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    button.disabled = true;
    try {
      const result = await CHANNELS[config.channel]({
        name: form.elements.name.value,
        message: form.elements.message.value,
      });
      if (result.state === 'sent') {
        form.reset();
        setStatus('success', 'Thank you. Your message has been sent.');
      } else {
        setStatus('info', 'WhatsApp should now be open with your message. Press Send there to deliver it. Nothing opened?', { url: result.url, label: 'Open WhatsApp' });
      }
    } catch (err) {
      setStatus('error', 'Sorry, that did not work. Please use LinkedIn or email instead.');
    } finally {
      button.disabled = false;
    }
  });

  /* ---------- Copy email ---------- */
  const copyBtn = document.getElementById('copy-email');
  const copyLabel = copyBtn && copyBtn.querySelector('span');
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (err) { /* fall through */ }
    const t = document.createElement('textarea');
    t.value = text;
    t.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(t);
    t.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    t.remove();
    return ok;
  }
  if (copyBtn) {
    const original = copyLabel.textContent;
    let timer;
    copyBtn.addEventListener('click', async () => {
      const ok = await copyText(copyBtn.dataset.email);
      copyBtn.focus();
      copyLabel.textContent = ok ? 'Email copied' : copyBtn.dataset.email;
      clearTimeout(timer);
      if (ok) timer = setTimeout(() => { copyLabel.textContent = original; }, 2500);
    });
  }
})();
