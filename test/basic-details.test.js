import { html, fixture, expect } from '@open-wc/testing';
import sinon, { stub } from 'sinon';
import '../src/LoanBasicDetails/BasicDetails.js';
import { Router } from '@vaadin/router';

describe('Basic details', () => {
  let element;
  before(async () => {
    element = await fixture(html`<basic-details></basic-details>`);
  });
  
  it('should check component accessibility', () => {
    const heading = element.shadowRoot.querySelector('h2');
    expect(element).to.be.accessible;
    expect(heading).to.be.accessible;
  });

  it('should check component elements', () => {
    const form = element.shadowRoot.querySelector('form');
    const input = element.shadowRoot.querySelector('lion-input');
    const button = element.shadowRoot.querySelectorAll('lion-button');
    expect(form).to.exist;
    expect(input).to.exist;
    expect(button).to.exist;
    expect(button.length).to.equal(2)
  });

  it('should check initial values', () => {
    expect(element.amount).to.equal(10000);
    expect(element.range).to.equal(2);
    expect(element.emiCalc).to.equal(0);
  });

  it("should check previous button click", () => {
    const routerSpy = sinon.spy(Router, 'go');
    const prevBtn = element.shadowRoot?.querySelector('.btn-previous');
    prevBtn.click();
    expect(routerSpy).to.have.called;
    expect(routerSpy.firstCall.args[0]).to.equal('/')
    routerSpy.restore();
  });

  it('check amount renders in words', () => {
    const spy = sinon.spy(element, '_numToWord');
    const amtInput = element.shadowRoot.querySelector('.amount');
    element._numToWord();
    amtInput.value = 10000;
    expect(spy).to.have.called
    expect(element.shadowRoot.querySelector('#word').innerHTML.trim()).to.equal('ten thousand');
    spy.restore();
  });

  it('check next button click - success post request with the inputs', ()=>{
    const spy = sinon.spy(window, 'fetch');
    element.shadowRoot.querySelector('.type').value = 'Home Loan';
    element.shadowRoot.querySelector('.amount').value = '200000';
    element.shadowRoot.querySelector('.period').value = '10';
    const nextBtn = element.shadowRoot?.querySelector('.btn-next');
    nextBtn.click();
    expect(spy.args[0][1].method).to.equal('POST');
    expect(spy.args[0][1].body).deep.equal('{"name":"Home Loan","amount":"200000","period":"10"}');
    expect(spy).to.have.called;
    spy.restore();
  });

  it('check next button click - error post request - amount is less than 10K', ()=>{
    const spy = sinon.spy(window, 'fetch');
    element.shadowRoot.querySelector('.type').value = 'Home Loan';
    element.shadowRoot.querySelector('.amount').value = '8000';
    element.shadowRoot.querySelector('.period').value = '10';
    const nextBtn = element.shadowRoot?.querySelector('.btn-next');
    nextBtn.click();
    expect([...element.shadowRoot.querySelector('.amount').classList].indexOf('e-handle')).to.not.equal(-1);
    expect(spy).to.not.have.called;
    spy.restore();
  });
});