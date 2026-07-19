export function BloodDrop({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 1C12 1 2 13 2 21a10 10 0 0 0 20 0C22 13 12 1 12 1Z"
        fill="url(#dropGrad)"
      />
      <path
        d="M8 20a4 4 0 0 0 4 4"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <defs>
        <linearGradient id="dropGrad" x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-primary-glow)" />
          <stop offset="1" stopColor="var(--color-primary)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
