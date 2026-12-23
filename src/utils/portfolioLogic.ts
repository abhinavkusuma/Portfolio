import type { SkillCategoryId, SkillGroup } from '../data/portfolio';

export function filterSkillGroups(
  groups: SkillGroup[],
  category: SkillCategoryId
): SkillGroup[] {
  if (category === 'all') {
    return groups;
  }
  return groups.filter((group) => group.id === category);
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please include a short message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildMailtoHref(
  recipient: string,
  values: ContactFormValues
): string {
  const subjectText = values.subject.trim()
    ? values.subject.trim()
    : `Portfolio inquiry from ${values.name.trim()}`;
  const bodyLines = [
    values.message.trim(),
    '',
    `From: ${values.name.trim()} (${values.email.trim()})`,
  ];
  const params = new URLSearchParams({
    subject: subjectText,
    body: bodyLines.join('\n'),
  });
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
}
