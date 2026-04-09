import React from 'react';
import { useRouteError } from 'react-router-dom';

function Error() {
  const error = useRouteError();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Oops! Something went wrong.404 Error</h2>
      <p>
        {error?.statusText || error?.message || "Unknown error occurred."}
      </p>
    </div>
  );
}

export default Error;
