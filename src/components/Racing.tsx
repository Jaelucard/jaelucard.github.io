function Car() {
  return (
    <g transform="scale(.55)" className="racecar">
      <g fill="#161415" stroke="#161415" strokeWidth="2">
        <path
          d="M-31 -36L-8 -14H10L31 -36M-30 45L0 30L30 45M-9 28L-31 37M9 28L31 37M-26 -40L-6 -35M6 -35L26 -40"
          fill="none"
          strokeWidth="3"
        />
        {[-1, 1].map((s) => (
          <g key={s} transform={'scale(' + s + ',1)'}>
            <rect x="19" y="-49" width="14" height="26" rx="4" />
            <rect x="17" y="26" width="17" height="28" rx="4" />
            <path d="M30 -45v18M31 31v19" stroke="#514d4a" strokeWidth="1.6" />
          </g>
        ))}
        <path d="M-19 -16H19L18 24L9 40L8 54H-8L-9 40L-18 24Z" />
      </g>
      <path d="M-32 -68L-11 -66L0 -62L11 -66L32 -68L32 -56L7 -54L-7 -54L-32 -56Z" fill="#171516" />
      <path d="M-31 -65L-4 -62L0 -63L4 -62L31 -65M-24 62H24" fill="none" stroke="#e8102c" strokeWidth="5" />
      <path
        d="M-4 -64H4L7 -27Q9 -17 17 -11L16 13L9 31L6 54H-6L-9 31L-16 13L-17 -11Q-9 -17 -7 -27Z"
        fill="#e8112d"
      />
      <path d="M-3 -55L0 -58L-1 -21L-12 -8Z" fill="#ff5b59" />
      <path d="M-12 8L-6 17H6L12 8L5 40H-5Z" fill="#ab001c" />
      <path d="M-4 -16H4L8 -4L6 9H-6L-8 -4Z" fill="#211d1c" />
      <circle cy="-1" r="5" fill="#ffdf59" />
      <path d="M-26 52H26V66H-26Z" fill="#151314" />
      <path d="M-23 58H23" stroke="#d81128" strokeWidth="6" />
      <path d="M-4 -37L4 -37M-4 -32L4 -32M-6 24H6" stroke="#fff" strokeWidth="3" />
    </g>
  );
}
export function Racing() {
  const l = 'M-95 35 L-6 62 C184 118 187 265 33 338 L-115 410',
    r = 'M352 -50 C310 80 164 72 164 208 C164 305 300 338 360 371';
  return (
    <div aria-hidden="true" className="tracks">
      {['left', 'right'].map((item, i) => (
        <svg key={item} className={item} viewBox="0 0 300 400" overflow="visible" fill="none">
          <g strokeLinecap="butt">
            {[116, 114, 86, 84, 70, 68].map((sw, j) => (
              <path
                key={sw}
                d={i ? r : l}
                stroke={j % 2 ? '#f5f2ec' : j === 0 ? '#dedad3' : j === 2 ? '#cbc6bd' : '#bfbab2'}
                strokeWidth={sw}
              />
            ))}
            <path d={i ? r : l} stroke="#dbd6ce" strokeDasharray="5 9" strokeWidth="1.7" />
            <path
              d={i ? r : l}
              pathLength="100"
              stroke="#d50b26"
              strokeOpacity=".78"
              strokeWidth="6"
              strokeDasharray={i ? '0 35 40 25' : '0 37 32 31'}
              transform={i ? 'translate(38,0) scale(1 .99)' : 'translate(-38,0)'}
            />
            <path
              d={i ? r : l}
              pathLength="100"
              stroke="#f5f2ec"
              strokeWidth="6.5"
              strokeDasharray="2 2"
              transform={i ? 'translate(38,0) scale(1 .99)' : 'translate(-38,0)'}
            />
          </g>
          {i === 1 ? (
            <g transform="translate(164,203) rotate(2)">
              <Car />
            </g>
          ) : null}
        </svg>
      ))}
    </div>
  );
}
