import React from 'react';
import { AlertCircle } from 'lucide-react';

function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="error-alert">
      <AlertCircle size={20} />
      <span>{message}</span>
    </div>
  );
}

export default ErrorMessage;
