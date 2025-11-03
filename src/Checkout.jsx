"use strict";

import { useState } from 'react';
import { postCheckout } from './services';

function Checkout({ onSuccess, onError }) {
  const [form, setForm] = useState({
    name: '', cardNumber: '', expiry: '', cvv: '',
    email: '', phone: '',
    address: { street: '', city: '', state: '', zip: '', country: '' },
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  function luhnCheck(num) {
    const n = String(num).replace(/\s|-/g, '');
    if (!/^[0-9]{12,19}$/.test(n)) return false;
    let sum = 0, dbl = false;
    for (let i = n.length - 1; i >= 0; i--) {
      let d = Number(n[i]);
      if (dbl) { d *= 2; if (d > 9) d -= 9; }
      sum += d; dbl = !dbl;
    }
    return sum % 10 === 0;
  }

  function isFutureExpiry(exp) {
    if (!/^\d{2}\/\d{2}$/.test(exp)) return false;
    const [mm, yy] = exp.split('/').map(Number);
    if (mm < 1 || mm > 12) return false;
    const now = new Date();
    const end = new Date(2000 + yy, mm, 0, 23, 59, 59, 999);
    return end.getTime() >= now.getTime();
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (name in form.address) {
      setForm({ ...form, address: { ...form.address, [name]: value } });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function validate() {
    if (!form.name || form.name.length > 100) return 'Invalid name';
    if (!luhnCheck(form.cardNumber)) return 'Invalid card number';
    if (!isFutureExpiry(form.expiry)) return 'Invalid expiry';
    if (!/^\d{3,4}$/.test(form.cvv)) return 'Invalid CVV';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return 'Invalid email';
    if (!form.phone || String(form.phone).length < 7) return 'Invalid phone';
    const { street, city, state, zip, country } = form.address;
    if (!street || !city || !state || !zip || !country) return 'Invalid address';
    return '';
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    if (v) { setError(v); onError && onError(v); return; }
    setSubmitting(true);
    setError('');
    postCheckout(form)
      .then(({ order }) => {
        onSuccess && onSuccess(order);
      })
      .catch(err => {
        const msg = err?.error || 'Checkout failed';
        setError(msg);
        onError && onError(msg);
      })
      .finally(() => setSubmitting(false));
  }

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      {error && <p className="status-error">{error}</p>}
      <form onSubmit={handleSubmit} className="checkout-form">
        <div className="field"><label>Name</label><input name="name" value={form.name} onChange={handleChange} /></div>
        <div className="field"><label>Card Number</label><input name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="4242 4242 4242 4242" /></div>
        <div className="field"><label>Expiry (MM/YY)</label><input name="expiry" value={form.expiry} onChange={handleChange} placeholder="12/29" /></div>
        <div className="field"><label>CVV</label><input name="cvv" value={form.cvv} onChange={handleChange} /></div>
        <div className="field"><label>Email</label><input name="email" value={form.email} onChange={handleChange} /></div>
        <div className="field"><label>Phone</label><input name="phone" value={form.phone} onChange={handleChange} /></div>
        <fieldset>
          <legend>Billing Address</legend>
          <div className="field"><label>Street</label><input name="street" value={form.address.street} onChange={handleChange} /></div>
          <div className="field"><label>City</label><input name="city" value={form.address.city} onChange={handleChange} /></div>
          <div className="field"><label>State</label><input name="state" value={form.address.state} onChange={handleChange} /></div>
          <div className="field"><label>ZIP</label><input name="zip" value={form.address.zip} onChange={handleChange} /></div>
          <div className="field"><label>Country</label><input name="country" value={form.address.country} onChange={handleChange} /></div>
        </fieldset>
        <button type="submit" disabled={submitting}>{submitting ? 'Processing...' : 'Pay Now'}</button>
      </form>
    </div>
  );
}

export default Checkout;


