import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  filterSkillGroups,
  hasValidationErrors,
  validateContactForm,
} from './portfolioLogic';
import { SKILL_GROUPS } from '../data/portfolio';

test('filterSkillGroups returns matching categories and all groups when unfiltered', () => {
  const all = filterSkillGroups(SKILL_GROUPS, 'all');
  assert.equal(all.length, SKILL_GROUPS.length);

  const automation = filterSkillGroups(SKILL_GROUPS, 'automation');
  assert.equal(automation.length, 1);
  assert.equal(automation[0].title, 'Automation Testing');

  const apiManual = filterSkillGroups(SKILL_GROUPS, 'api-manual');
  assert.equal(apiManual.length, 2);
  assert.ok(apiManual.every((group) => group.id === 'api-manual'));
});

test('validateContactForm flags missing or invalid inputs', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Recruiter',
    email: 'not-an-email',
    subject: 'QA Role',
    message: 'Interested in speaking about a test engineer role.',
  });
  assert.equal(hasValidationErrors(badEmailErrors), true);
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.name, undefined);
  assert.equal(badEmailErrors.message, undefined);

  const validErrors = validateContactForm({
    name: 'Recruiter',
    email: 'hiring@company.com',
    subject: 'QA Opportunity',
    message: 'We would love to schedule an introductory call.',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('buildMailtoHref encodes subject and body with spaces as %20', () => {
  const href = buildMailtoHref('abhinavabhi337@gmail.com', {
    name: 'Anita Rao',
    email: 'anita@example.com',
    subject: 'QA Interview',
    message: 'Let us connect this week.',
  });
  assert.ok(href.startsWith('mailto:abhinavabhi337@gmail.com?'));
  assert.ok(href.includes('subject=QA%20Interview'));
  assert.ok(href.includes('anita%40example.com'));
  assert.equal(href.includes('+'), false);
});
