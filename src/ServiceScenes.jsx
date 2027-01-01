// Each scene shares a 128 × 112 coordinate space.
export function LaravelScene() {
  return (
    <>
      <rect x="9" y="16" width="110" height="80" rx="10" />
      <path className="scene-muted" d="M9 34h110M21 25h2m6 0h2m6 0h2" />
      <path d="M22 49l7 6-7 6" />
      <path className="command" pathLength="1" d="M38 55h14m7 0h16m7 0h7" />
      {[0, 1, 2].map(i => <rect key={i} className="job" style={{ '--step': i }} x={22 + i * 29} y="72" width="24" height="8" rx="2" />)}
    </>
  )
}

export function WordPressScene() {
  return (
    <>
      <rect x="14" y="11" width="100" height="90" rx="9" className="scene-muted" />
      <path d="M15 30h98M24 21h12m42 0h7m8 0h9" />
      <rect className="wp-hero" x="24" y="40" width="80" height="22" rx="4" />
      <g className="wp-column">
        <rect x="24" y="70" width="37" height="21" rx="4" />
        <path d="M70 74h32m-32 8h23m-23 8h28" />
      </g>
    </>
  )
}

export function AutomationScene() {
  return (
    <>
      <path className="scene-muted" d="M30 56h22c22 0 7-30 29-30h10M52 56c22 0 7 30 29 30h10" />
      <circle cx="20" cy="56" r="10" />
      <rect x="91" y="15" width="22" height="22" rx="5" />
      <path d="M91 78h22v16H91zm0 0 11 9 11-9" />
      <circle className="route-top" cx="30" cy="56" r="3" />
      <circle className="route-bottom" cx="30" cy="56" r="3" />
    </>
  )
}

export function AssistantScene() {
  return (
    <>
      <path className="scene-muted" d="M14 17h68v39H35L20 67V56h-6Z" />
      <path d="M25 30h45M25 42h25" />
      <path d="M48 49h67v39h-7v11L94 88H48Z" fill="#161f19" />
      {[0, 1, 2].map(i => <circle className="reply-dot" style={{ '--step': i }} key={i} cx={67 + i * 14} cy="69" r="3" />)}
    </>
  )
}

export function PaymentScene() {
  return (
    <>
      <g className="bank-card">
        <rect x="12" y="24" width="94" height="62" rx="9" />
        <path d="M12 41h94M25 72h15m8 0h8" />
        <rect x="24" y="51" width="14" height="10" rx="2" className="scene-muted" />
      </g>
      <g className="approval">
        <circle cx="96" cy="78" r="20" fill="#18241b" />
        <path className="approval-tick" d="M86 78l7 7 13-14" pathLength="1" />
      </g>
    </>
  )
}

export function SaaSScene() {
  return (
    <>
      <rect x="11" y="14" width="106" height="84" rx="9" />
      <path className="scene-muted" d="M37 14v84M20 27h8m-8 10h8m-8 10h6M49 29h31m-31 9h19" />
      {[15, 29, 21, 40].map((height, i) => (
        <rect key={i} className="usage-bar" style={{ '--step': i }} x={49 + i * 15} y={86 - height} width="9" height={height} rx="2" />
      ))}
    </>
  )
}

export function DocumentScene() {
  return (
    <>
      <path d="M26 10h51l20 20v72H26Zm51 0v20h20M40 32h19" />
      <path className="scene-muted" d="M40 48h40M40 60h24M40 72h40M40 84h18" />
      <rect className="extracted-field" x="36" y="65" width="50" height="14" rx="3" />
      <path className="scan-line" d="M15 31h96" />
    </>
  )
}

export function DeviceScene() {
  return (
    <>
      <rect x="9" y="20" width="86" height="58" rx="6" />
      <path d="M52 78v12m-16 0h32M9 66h73" />
      <rect x="82" y="41" width="36" height="60" rx="6" fill="#111917" />
      <path d="M96 93h8" />
      <path className="sync-path" d="M35 41h24c16 0 9 23 27 23h15" pathLength="1" />
      <circle cx="35" cy="41" r="5" />
      <circle cx="102" cy="64" r="5" />
    </>
  )
}
