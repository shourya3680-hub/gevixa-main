export const GEVIXA_CONTACT_EMAIL = 'shouryapratapsinghrathore@gmail.com';
export const GEVIXA_CONTACT_PHONE = '+91 9784434273';

export function getTelHref(phone: string): string {
  const normalized = phone.trim().replace(/[^\d+]/g, '');
  return `tel:${normalized}`;
}

export function getWhatsAppHref(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getMailtoHref(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
