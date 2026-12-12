export function Icon({ kind }: { kind: 'file' | 'play' | 'detail' | 'close' | 'copy' | 'stopwatch' }) {
  const paths = {
    file: (
      <>
        <path d="M6 2.5h8l4 4V21H6zM13 3v5h5M9 12h6M9 16h5" />
      </>
    ),
    play: <path d="M6 3.5L20 12 6 20.5Z" stroke="none" fill="currentColor" />,
    detail: <path d="M9 5l7 7-7 7" />,
    close: <path d="M5 5l14 14M5 19L19 5" />,
    copy: (
      <>
        <rect x="8" y="8" width="13" height="13" rx="2" />
        <path d="M16 8V3H3v13h5" />
      </>
    ),
    stopwatch: (
      <>
        <circle cx="12" cy="14" r="8" />
        <path d="M10 2h4M12 6V2M12 10v4l3 1M18 8l2-2" />
      </>
    ),
  };
  return (
    <svg
      className="icon"
      width="20"
      height="20"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {paths[kind]}
    </svg>
  );
}
