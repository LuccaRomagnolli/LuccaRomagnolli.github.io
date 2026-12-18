export function IconBranch() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4.2 2.2a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zm0 8.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM11.2 5.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        d="M4.2 5.2v5.2M4.2 6.2c2.4.2 3.6.8 5.2 1.6"
      />
    </svg>
  );
}

export function IconSearch() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconCaret() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path d="M4 6.2 8 10l4-3.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconCheck() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <path
        d="M4.7 8.2 7 10.4l4.4-4.8"
        fill="none"
        stroke="#0d1117"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconCircle() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconFile() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3.2 1.5h6.1L12.8 5v9.3a.7.7 0 0 1-.7.7H3.2a.7.7 0 0 1-.7-.7V2.2a.7.7 0 0 1 .7-.7zm5.6 1.2v2.6h2.6"
      />
    </svg>
  );
}

export function IconFolder({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d={
          open
            ? 'M1.5 4.2A1.2 1.2 0 0 1 2.7 3h3l1.2 1.3h6.4A1.2 1.2 0 0 1 14.5 5.5v.6H2.2L1.5 4.2zm.4 2.6h13l-1.1 5.4a1.2 1.2 0 0 1-1.2 1H3.2a1.2 1.2 0 0 1-1.2-1L1.9 6.8z'
            : 'M1.5 3.4A1.2 1.2 0 0 1 2.7 2.2h3.1L7 3.6h6.3a1.2 1.2 0 0 1 1.2 1.2v7.6a1.2 1.2 0 0 1-1.2 1.2H2.7a1.2 1.2 0 0 1-1.2-1.2V3.4z'
        }
      />
    </svg>
  );
}

export function IconPin() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M9.8 1.6 14.4 6.2l-1.1 1.1-1.2-.4-2.3 2.3.3 2.6-1.1 1.1-2.4-2.4-3.2 3.2-1.1-1.1 3.2-3.2-2.4-2.4 1.1-1.1 2.6.3 2.3-2.3-.4-1.2 1.1-1.1z"
      />
    </svg>
  );
}
