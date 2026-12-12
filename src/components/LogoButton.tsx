import { useState } from 'react';

export const monogram = 'M0 0H484V221.849L676 83.918V276L328 526L0 313V192H156V228.298L220 269.859V156H0ZM48 48H328V468.767L48 286.938V240H108V254.36L268 358.262V108H48ZM376 48H436V315.434L628 177.503V251.381L376 432.415Z';

export function LogoButton() {
  const [rotation, setRotation] = useState(0);

  return (
    <button
      type="button"
      className="nav-logo"
      aria-label="Spin JL logo"
      title="Give it a spin"
      onClick={() => setRotation((angle) => angle + 360)}
    >
      <svg
        className="nav-logo-mark"
        viewBox="0 0 676 526"
        width="44"
        height="35"
        aria-hidden="true"
        focusable="false"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <path
          fill="currentColor"
          fillRule="evenodd"
          d={monogram}
        />
      </svg>
    </button>
  );
}
