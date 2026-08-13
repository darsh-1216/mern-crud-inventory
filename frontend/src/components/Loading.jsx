import React from 'react';
import { Loader2 } from 'lucide-react';

function Loading({ message = 'Loading...' }) {
  return (
    <div className="loading-spinner-container">
      <Loader2 className="spinner-icon" size={36} />
      <p>{message}</p>
    </div>
  );
}

export default Loading;
