import { html, fixture, expect } from '@open-wc/testing';
import { isTemplatePartActive } from 'lit-html';

import '../loan-application.js';

describe('LoanApplication', () => {
  let element;
  before(async () => {
    element = await fixture(html`<loan-application></loan-application>`);
  });

  it('should check component accessibility', () => {
    expect(element).to.be.accessible;
  });

  it('should check for title', () => {
      expect(element.title).to.equal('Hey there');
  })
});
