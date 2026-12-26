/** The platform's own seal, for the sample document. It is not a notary public's official seal. */
export function Seal({ className = '' }: { className?: string }) {
  const teeth = Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * 2 * Math.PI
    const b = ((i + 0.5) / 40) * 2 * Math.PI
    return `${(100 + 97 * Math.cos(a)).toFixed(1)} ${(100 + 97 * Math.sin(a)).toFixed(1)} ${(100 + 90 * Math.cos(b)).toFixed(1)} ${(100 + 90 * Math.sin(b)).toFixed(1)}`
  }).join(' ')
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <defs><path id="seal-ring" d="M100 100m-67 0a67 67 0 1 1 134 0a67 67 0 1 1-134 0" /></defs>
      <polygon points={teeth} fill="#d0202e" />
      <circle cx="100" cy="100" r="83" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="100" cy="100" r="55" fill="none" stroke="#fff" strokeWidth="2" />
      <text fill="#fff" fontSize="15.5" fontWeight="700" letterSpacing="2.1"><textPath href="#seal-ring" textLength="414">NOTARYBD.COM  •  SAMPLE SEAL  •  </textPath></text>
      <path d="M77 101l16 16 31-33" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
