"use client";

import { useMemo, useState } from "react";

const greetings = [
  "Hey there!",
  "Hiya!",
  "Howdy!",
  "Yo!",
  "Bonjour!"
];

export default function Page() {
  const [name, setName] = useState("");
  const [variant, setVariant] = useState(0);

  const headline = useMemo(() => {
    const base = greetings[variant];
    return name.trim().length > 0 ? `${base} ${name.trim()}!` : base;
  }, [name, variant]);

  return (
    <main>
      <h1>{headline}</h1>
      <p>
        Drop your name, pick a vibe, and let this tiny greeting generator craft a
        perfectly casual “Hy”.
      </p>
      <div className="stack">
        <label className="field">
          <span>Name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Type your name"
            aria-label="Your name"
          />
        </label>
        <div className="picker" role="radiogroup" aria-label="Greeting style">
          {greetings.map((greeting, index) => (
            <button
              key={greeting}
              className={index === variant ? "option active" : "option"}
              type="button"
              role="radio"
              aria-checked={index === variant}
              onClick={() => setVariant(index)}
            >
              {greeting}
            </button>
          ))}
        </div>
      </div>
      <div className="preview" aria-live="polite">
        <span className="bubble">{headline}</span>
      </div>
    </main>
  );
}
