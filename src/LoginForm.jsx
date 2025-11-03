"use strict";

import { useState } from 'react';
import AnimatedBackground from './AnimatedBackground';

function LoginForm({ onLogin, onRegister }) {
  const [username, setUsername] = useState('');

  function onChange(e) {
    setUsername(e.target.value);
  }

  function onSubmit(e) {
    e.preventDefault();

    const submitter = e.nativeEvent.submitter;
    const action = submitter?.value;



    if (action == 'login' && username) {

      onLogin(username);
    } else if (action == 'register') {

      onRegister(username);
    }
  }

  return (
    <div className="login-container">
      <AnimatedBackground />
      <div className="login">
      <form className="login-form" action="#/login" onSubmit={onSubmit}>
        <h1 className='login-text'>Login / Register</h1>
        <label>
          <span>Username: </span>
          <input className="login-username" value={username} onChange={onChange} />
        </label>
        <button className="login-button" name="action" value="login" type="submit">Login</button>
        <button className="login-button" name="action" value="register" type="submit">Register</button>
      </form>
      </div>
    </div>
  );

}

export default LoginForm;
