import React from 'react';
import { Link } from 'react-router-dom';

const Payments = () => {
  return (
    <div>
      <h1>Payments</h1>
      <p>Enter your payment details below:</p>
      <form>
        <label>
          Card Number:
          <input type="text" name="cardNumber" />
        </label>
        <br />
        <label>
          Expiration Date:
          <input type="text" name="expirationDate" />
        </label>
        <br />
        <label>
          CVV:
          <input type="text" name="cvv" />
        </label>
        <br />
        <Link to="/confirmation">
          <button>Submit Payment</button>
        </Link>
      </form>
    </div>
  );
};

export default Payments;
