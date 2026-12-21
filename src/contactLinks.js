export const contactEmail = 'kriyato.it.solutions@gmail.com';

export function gmailCompose(subject, recipient = contactEmail) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: recipient, su: subject });
  return `https://mail.google.com/mail/?${params}`;
}

export async function copyContactEmail() {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(contactEmail);
      return;
    } catch { /* Try the selection fallback below. */ }
  }
  const field = document.createElement('textarea');
  field.value = contactEmail;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  try {
    field.select();
    if (!document.execCommand('copy')) throw new Error('Copy unavailable');
  } finally {
    field.remove();
  }
}
