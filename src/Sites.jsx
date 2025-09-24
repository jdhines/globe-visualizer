import React from 'react';
import { useLocation } from 'react-router-dom';

export default function Sites() {
  const location = useLocation();
  const bbox = location.state?.bbox;
  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Sites Page</h1>
      <p>This is the Sites page. You navigated here by clicking a highlighted polygon on the globe.</p>
      {bbox && (
        <div className="mt-4">
          <h2 className="text-xl font-semibold mb-2">Bounding Box:</h2>
          <pre className="bg-gray-700 p-2 rounded inline-block">{JSON.stringify(bbox)}</pre>
        </div>
      )}
    </div>
  );
}
