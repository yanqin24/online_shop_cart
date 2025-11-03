"use strict";

import { MESSAGES } from './constants';
import './status.css';

function Status({ msg }) {

  const message = MESSAGES[msg] || MESSAGES.default;
  return (
    <div className="status">
      {msg && message}
    </div>
  );
}

export default Status;
