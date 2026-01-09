import { html, fixture, expect } from '@open-wc/testing';
import sinon, { stub } from 'sinon';
import '../src/SuccessAndError/Success.js';
import '../src/SuccessAndError/Error.js';
import { Router } from '@vaadin/router';
import { localize } from '@lion/localize';

describe('Success window ', () => {
    let element;

    before(async () => {
        element = await fixture(html`<loan-success></loan-success>`);
    });

    it('should check component accessibility', () => {
        expect(element).to.be.accessible;
    });

   
    it('check home button click', () => {
        const routerSpy = sinon.spy(Router, 'go')
        const homeBtn = element.shadowRoot?.querySelector('.home-btn');
        homeBtn.click();
        expect(routerSpy).to.have.called;
        expect(routerSpy.firstCall.args[0]).to.equal('/');
        routerSpy.restore();
    });

     it('should check header label', () => {
        const heading = element.shadowRoot.querySelector('h2');
        const paragraph = element.shadowRoot.querySelector('p');
        expect(heading).to.be.accessible;
        expect(paragraph).to.be.accessible;
        expect(paragraph.innerText).to.equal(localize.msg('change-language:scsDesc'));
    });
    

});

describe('error window', () => {
    let element;

    before(async () => {
        element = await fixture(html`<loan-error></loan-error>`);
    });

    it('should check component accessibility', () => {
        expect(element).to.be.accessible;
    });

    it('should check header label', () => {
        const heading = element.shadowRoot.querySelector('h2');
        const paragraph = element.shadowRoot.querySelector('p');
        expect(heading).to.be.accessible;
        expect(paragraph).to.be.accessible;
        expect(paragraph.innerText).to.equal(localize.msg('change-language:errDesc'));
    });

    it('should check home button click', () => {
        const routerSpy = sinon.spy(Router, 'go')
        const homeBtn = element.shadowRoot?.querySelector('.home-btn');
        homeBtn.click();
        expect(routerSpy).to.have.called;
        expect(routerSpy.firstCall.args[0]).to.equal('/');
        routerSpy.restore();
    });
  });