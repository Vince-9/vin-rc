import React, { useState } from 'react';
import { Calculator } from 'vin-rc';

export default function App() {
  const [lastResult, setLastResult] = useState<string>('');

  return (
    <>
      <p className="demo-title">vin-rc / Calculator</p>
      <Calculator onResult={(val) => setLastResult(val)} />
      {lastResult && (
        <p className="demo-history">上次结果：{lastResult}</p>
      )}
    </>
  );
}
