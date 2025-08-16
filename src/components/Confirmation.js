import React from 'react';
import { Link } from 'react-router-dom';

const Confirmation = () => {
  return (
    <div>
      <h1>Confirmation</h1>
      <p>Your payment has been successfully processed.</p>
      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </div>
  );
};

export default Confirmation;
