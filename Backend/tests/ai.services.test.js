const test = require('node:test');
const assert = require('node:assert/strict');

process.env.GROQ_API_KEY = 'test-key';

const { extractResumeHtml, extractResumeText } = require('../src/services/ai.services');

test('extractResumeHtml returns html from a direct payload', () => {
  const html = '<html><body>Direct</body></html>';
  assert.equal(extractResumeHtml({ html }), html);
});

test('extractResumeHtml returns html from nested resume payloads', () => {
  const html = '<html><body>Nested</body></html>';
  assert.equal(extractResumeHtml({ resume: { html } }), html);
  assert.equal(extractResumeHtml({ response: { resumeHtml: html } }), html);
});

test('extractResumeHtml returns a fallback HTML string when the payload is plain text', () => {
  const result = extractResumeHtml('Plain text response');
  assert.match(result, /<!DOCTYPE html>/i);
  assert.match(result, /Plain text response/i);
});

test('extractResumeText returns readable resume text from an HTML-like payload', () => {
  const text = extractResumeText({ text: 'Experienced React developer with strong backend skills.' });
  assert.match(text, /React developer/i);
});

test('extractResumeText strips tags and keeps readable text', () => {
  const text = extractResumeText('<h1>Jane Doe</h1><p>Frontend engineer</p>');
  assert.match(text, /Jane Doe/i);
  assert.match(text, /Frontend engineer/i);
});
