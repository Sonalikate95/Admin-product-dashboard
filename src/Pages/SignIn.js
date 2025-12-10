import React from 'react';
import './styles/SignIn.css'

const SignIn = () => {
  return (
    <div className="signin-container">
      <h2>Sign In</h2>
      <form>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default SignIn;
