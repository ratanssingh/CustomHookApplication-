import React from 'react';
import { useForm } from '../hooks/useForm';

const FormsPage = () => {
 
  const { values: loginValues, handleChange: handleLoginChange, resetForm: resetLoginForm } = useForm({ email: '', password: '' });

  
  const { values: signupValues, handleChange: handleSignupChange, resetForm: resetSignupForm } = useForm({ username: '', email: '', password: '' });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in with: ${JSON.stringify(loginValues)}`);
    resetLoginForm();
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    alert(`Signing up with: ${JSON.stringify(signupValues)}`);
    resetSignupForm();
  };

  return (
    <div className="forms-container">
      <form onSubmit={handleLoginSubmit}>
        <h2>Login Form</h2>
        <input type="email" name="email" value={loginValues.email} onChange={handleLoginChange} placeholder="Email" />
        <input type="password" name="password" value={loginValues.password} onChange={handleLoginChange} placeholder="Password" />
        <button type="submit">Login</button>
      </form>

      <form onSubmit={handleSignupSubmit}>
        <h2>Signup Form</h2>
        <input type="text" name="username" value={signupValues.username} onChange={handleSignupChange} placeholder="Username" />
        <input type="email" name="email" value={signupValues.email} onChange={handleSignupChange} placeholder="Email" />
        <input type="password" name="password" value={signupValues.password} onChange={handleSignupChange} placeholder="Password" />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default FormsPage;