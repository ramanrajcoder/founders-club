const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (value) => EMAIL.test(value.trim());

export function toUrl(value) {
  const text = value.trim();
  if (!text || /\s/.test(text)) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
    return url.hostname.includes('.') ? url : null;
  } catch {
    return null;
  }
}

function isLinkedInProfile(value) {
  const url = toUrl(value);
  return Boolean(url && /(^|\.)linkedin\.com$/i.test(url.hostname) && /^\/in\/[^/]+/i.test(url.pathname));
}

function isPhone(value) {
  const digits = value.replace(/\D/g, '');
  return /^\+?[\d\s().-]+$/.test(value.trim()) && digits.length >= 7 && digits.length <= 15;
}

export function validateApplication(v) {
  const errors = {};
  const required = (key, message) => {
    if (!v[key]?.trim()) errors[key] = message;
  };

  if ((v.fullName ?? '').trim().length < 2) errors.fullName = 'Enter your full name.';
  if (!isEmail(v.email ?? '')) errors.email = 'Enter a valid email address.';
  if (!isPhone(v.phone ?? '')) errors.phone = 'Enter a valid phone number, including country code.';
  required('designation', 'Enter your current designation.');
  required('company', 'Enter your company or organisation.');
  required('city', 'Enter your primary city.');
  if (!isLinkedInProfile(v.linkedin ?? '')) errors.linkedin = 'Enter a LinkedIn profile link, such as linkedin.com/in/yourname.';
  if (!toUrl(v.website ?? '')) errors.website = 'Enter a valid website address.';
  if ((v.introduction ?? '').trim().length < 20) errors.introduction = 'Write at least 20 characters.';
  if (!v.consent) errors.consent = 'Consent to verification is required.';
  return errors;
}
