import { html, fixture, expect } from '@open-wc/testing';
import sinon, { stub } from 'sinon';
import '../src/Customer/Customer-details.js';
import { Router } from '@vaadin/router';
import { localize } from '@lion/localize';

describe('customer details', () => {
  let element;
  before(async () => {
    element = await fixture(html`<customer-details></customer-details>`);
  })

  it('should check component accessibility', () => {
    const heading = element.shadowRoot.querySelector('h2');
    expect(element).to.be.accessible;
    expect(heading).to.be.accessible;
  });

  it('should check header label', () => {
    const heading = element.shadowRoot.querySelector('h2');
    expect(element).to.be.accessible;
    expect(heading.innerText).to.equal(localize.msg('change-language:customer'));
  });

  it('should check inputs', () => {
    const firstName = element.shadowRoot.getElementById('first_name');
    const lastName = element.shadowRoot.getElementById('last_name');
    const dob = element.shadowRoot.getElementById('dateof_birth');
    const email = element.shadowRoot.getElementById('email');
    const mobile = element.shadowRoot.getElementById('mobile_number');
    const monthlysalary = element.shadowRoot.getElementById('monthly_salary');
    const emi = element.shadowRoot.getElementById('EMIs_amount');
    expect(firstName.label).to.equal(localize.msg('change-language:firstname'));
    expect(lastName.label).to.equal(localize.msg('change-language:lastname'));
    expect(dob.label).to.equal(localize.msg('change-language:dateofbirth'));
    expect(email.label).to.equal(localize.msg('change-language:email'));
    expect(mobile.label).to.equal(localize.msg('change-language:mobilenumber'));
    expect(monthlysalary.label).to.equal(localize.msg('change-language:monthlysalary'));
    expect(emi.label).to.equal(localize.msg('change-language:previousemi'));
  });

  xit('should check next button click - success post request with the inputs', ()=>{
      const spy = sinon.spy(window, 'fetch');
      element.shadowRoot.getElementById('first_name').value = 'Mike';
      element.shadowRoot.getElementById('last_name').value = 'Luke';
      element.shadowRoot.getElementById('dateof_birth').value = '14/04/2000';
      element.shadowRoot.getElementById('email').value = 'Mike-luke@gmail.com';
      element.shadowRoot.getElementById('mobile_number').value = '8123456714';
      element.shadowRoot.getElementById('monthly_salary').value = '10000';
      element.shadowRoot.getElementById('EMIs_amount').value = '100';
      element.shadowRoot.getElementById('terms').value = '';

      const nextBtn = element.shadowRoot?.getElementById('nextbtn');
      nextBtn.click();
      expect(spy.args[0][1].method).to.equal('POST');
      expect(spy.args[0][1].body).deep.equal({
        "first_name": "Mike",
        "last_name": "Luke",
        "dateof_birth": "2000-04-14",
        "email": "Mike-luke@gmail.com",
        "mobile_number": "8123456714",
        "monthly_salary": 10000,
        "EMIs_amount": 100,
        "terms": [
          ""
        ]});
      expect(spy).to.have.called;
      spy.restore();
    });
  
}); 