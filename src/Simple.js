import React from 'react';

function Simple() {
  return (
    <div>
      <h1>Hello World</h1>
      <button onClick={() => alert('Test')}>Click Me</button>
    </div>
  );
}

export default Simple;