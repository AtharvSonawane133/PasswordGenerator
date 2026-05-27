import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './Pass.css';

const Pass = () => {
  const [length, setLength] = useState(10);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');

  const passRef = useRef(null);

  const copyToClipboard = useCallback(() => {
    passRef.current?.select();
    passRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
    alert('Password copied to clipboard!');
  }, [password]);

  const passwordGenerator = useCallback(() => {
    let pass = '';
    // base chars
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    if (numberAllowed) str += '0123456789';
    if (charAllowed) str += '!@$%^&*()-_=<>,.?/';

    // safeguard (shouldn't happen)
    if (!str.length) return;

    for (let i = 0; i < length; i++) {
      const idx = Math.floor(Math.random() * str.length);
      pass += str[idx];
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);


  const label = useMemo(() => {
    return password ? 'Regenerate password' : 'Generate password';
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="pass-wrapper">
      <div className="pass-card">
        <h1 className="pass-title">Password generator</h1>

        <div className="pass-controls">
          <div className="pass-password-row">
            <input
              className="pass-password-input"
              type="text"
              value={password}
              placeholder="password"
              ref={passRef}
              readOnly
            />

            <button className="pass-copy-btn" type="button" onClick={copyToClipboard}>
              Copy
            </button>
          </div>

          <div className="pass-row">
            <div className="pass-row-title">Length: {length}</div>
            <input
              className="pass-range"
              type="range"
              min={3}
              max={20}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
            />

            <div className="pass-checkbox-grid">
              <label className="pass-checkbox" htmlFor="numberInput">
                <input
                  type="checkbox"
                  id="numberInput"
                  checked={numberAllowed}
                  onChange={() => setNumberAllowed((prev) => !prev)}
                />
                <span>Numbers</span>
              </label>

              <label className="pass-checkbox" htmlFor="charInput">
                <input
                  type="checkbox"
                  id="charInput"
                  checked={charAllowed}
                  onChange={() => setCharAllowed((prev) => !prev)}
                />
                <span>Characters</span>
              </label>
            </div>

            <button
              className="pass-copy-btn"
              type="button"
              onClick={passwordGenerator}
              aria-label={label}
            >
              {label}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pass;

