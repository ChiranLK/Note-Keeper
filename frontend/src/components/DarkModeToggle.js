// components/DarkModeToggle.js
import React, { useState, useEffect } from 'react';

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? 'bg-gray-900 text-white' : '';
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)} className="p-2 border rounded">
      {dark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
