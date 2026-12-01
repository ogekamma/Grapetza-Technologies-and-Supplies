// Original flat illustrations of IT equipment, drawn in the GRAPETZA palette.
// Each takes className for sizing. Swap for real product photos any time
// (see Solutions.jsx: add an `image` URL to an item in data/content.js).

const D = '#2a0f4d'
const M = '#3f1670'
const P = '#561d91'
const L = '#a3e635'

function Frame({ children, className }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <ellipse cx="100" cy="140" rx="64" ry="6" fill={D} opacity="0.12" />
      {children}
    </svg>
  )
}

export function ServerRack({ className }) {
  return (
    <Frame className={className}>
      <rect x="52" y="10" width="96" height="124" rx="9" fill={D} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(0 ${i * 28})`}>
          <rect x="60" y="18" width="80" height="22" rx="4" fill={P} />
          <rect x="66" y="25" width="34" height="3" rx="1.5" fill="#b98eee" />
          <rect x="66" y="31" width="24" height="3" rx="1.5" fill="#9a5de3" />
          <circle cx="124" cy="29" r="2.6" fill={L} />
          <circle cx="132" cy="29" r="2.6" fill={i % 2 ? '#d7bff6' : L} />
        </g>
      ))}
    </Frame>
  )
}

export function Laptop({ className }) {
  return (
    <Frame className={className}>
      <rect x="46" y="20" width="108" height="76" rx="7" fill={D} />
      <rect x="52" y="26" width="96" height="64" rx="3" fill="#ece0fb" />
      <rect x="58" y="32" width="34" height="6" rx="3" fill="#9a5de3" />
      <rect x="58" y="43" width="22" height="4" rx="2" fill="#d7bff6" />
      <rect x="58" y="51" width="28" height="4" rx="2" fill="#d7bff6" />
      <polyline points="98,78 108,64 118,70 130,50 142,58" stroke={P} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="130" cy="50" r="3" fill={L} />
      <rect x="28" y="98" width="144" height="11" rx="5.5" fill={P} />
      <rect x="86" y="98" width="28" height="4" rx="2" fill={M} />
    </Frame>
  )
}

export function Router({ className }) {
  return (
    <Frame className={className}>
      <path d="M62 84 48 32M138 84l14-52M100 84V24" stroke={P} strokeWidth="6" strokeLinecap="round" />
      <circle cx="48" cy="30" r="4" fill={L} />
      <circle cx="152" cy="30" r="4" fill={L} />
      <circle cx="100" cy="22" r="4" fill={L} />
      <rect x="36" y="82" width="128" height="38" rx="9" fill={M} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={50 + i * 16} y="104" width="11" height="8" rx="2" fill={D} />
      ))}
      <circle cx="124" cy="96" r="3" fill={L} />
      <circle cx="136" cy="96" r="3" fill={L} />
      <circle cx="148" cy="96" r="3" fill="#d7bff6" />
      <path d="M78 66a30 30 0 0 1 44 0M86 72a19 19 0 0 1 28 0" stroke="#9a5de3" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </Frame>
  )
}

export function Firewall({ className }) {
  return (
    <Frame className={className}>
      <rect x="26" y="52" width="148" height="52" rx="8" fill={D} />
      <rect x="26" y="52" width="148" height="8" rx="4" fill={P} />
      <path d="M58 66 44 71v10c0 8 6 14 14 17 8-3 14-9 14-17V71L58 66Z" fill="#9a5de3" />
      <path d="m52 82 4.5 4.5L65 77" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={86 + i * 13} y="78" width="9" height="9" rx="2" fill={M} stroke="#9a5de3" strokeWidth="1" />
      ))}
      <circle cx="160" cy="70" r="2.6" fill={L} />
      <circle cx="152" cy="70" r="2.6" fill={L} />
      <rect x="86" y="92" width="68" height="3" rx="1.5" fill={P} />
    </Frame>
  )
}

export function Ups({ className }) {
  return (
    <Frame className={className}>
      <rect x="60" y="12" width="80" height="120" rx="9" fill={M} />
      <rect x="70" y="22" width="60" height="26" rx="4" fill="#0b0714" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={75 + i * 13} y="30" width="9" height="10" rx="2" fill={i < 3 ? L : '#3f1670'} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="72" y={60 + i * 8} width="56" height="3" rx="1.5" fill={P} />
      ))}
      <path d="M102 100 94 114h7l-3 10 11-15h-7l3-9Z" fill={L} />
      <circle cx="123" cy="118" r="3" fill="#d7bff6" />
    </Frame>
  )
}

export function Camera({ className }) {
  return (
    <Frame className={className}>
      <rect x="158" y="14" width="14" height="112" rx="5" fill={P} />
      <rect x="132" y="66" width="30" height="10" rx="4" fill={P} />
      <rect x="38" y="48" width="106" height="10" rx="5" fill={P} />
      <rect x="40" y="54" width="100" height="40" rx="11" fill={M} />
      <circle cx="58" cy="74" r="18" fill={D} />
      <circle cx="58" cy="74" r="11" fill="#0b0714" />
      <circle cx="58" cy="74" r="4.5" fill="#7e36cf" />
      <circle cx="55" cy="71" r="1.6" fill="#fff" opacity="0.8" />
      <circle cx="122" cy="66" r="2.6" fill={L} />
      <rect x="88" y="70" width="24" height="3" rx="1.5" fill={P} />
      <rect x="88" y="77" width="16" height="3" rx="1.5" fill={P} />
    </Frame>
  )
}

export function CloudNode({ className }) {
  return (
    <Frame className={className}>
      <circle cx="78" cy="78" r="24" fill="#d7bff6" />
      <circle cx="108" cy="62" r="30" fill="#d7bff6" />
      <circle cx="138" cy="80" r="22" fill="#d7bff6" />
      <rect x="54" y="80" width="106" height="26" rx="13" fill="#d7bff6" />
      <rect x="84" y="56" width="32" height="14" rx="3.5" fill={M} />
      <rect x="84" y="74" width="32" height="14" rx="3.5" fill={P} />
      <circle cx="108" cy="63" r="2" fill={L} />
      <circle cx="108" cy="81" r="2" fill={L} />
      <path d="M100 118v-8M116 118v-8" stroke="#9a5de3" strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="122" r="4" fill="#9a5de3" />
      <circle cx="116" cy="122" r="4" fill="#9a5de3" />
    </Frame>
  )
}
