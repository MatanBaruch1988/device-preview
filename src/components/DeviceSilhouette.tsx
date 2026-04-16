import type { Device } from '../data/devices'

type SilhouetteType =
  | 'iphone-dynamic'
  | 'iphone-notch'
  | 'iphone-se'
  | 'samsung-standard'
  | 'samsung-fold'
  | 'samsung-flip'
  | 'android-standard'

function getSilhouetteType(device: Device): SilhouetteType {
  if (device.manufacturer === 'Apple') {
    if (device.frameStyle.notch === 'dynamic-island') return 'iphone-dynamic'
    if (device.frameStyle.notch === 'notch') return 'iphone-notch'
    return 'iphone-se'
  }
  if (device.manufacturer === 'Samsung') {
    if (device.id === 'galaxy-z-fold-6') return 'samsung-fold'
    if (device.id === 'galaxy-z-flip-6') return 'samsung-flip'
    return 'samsung-standard'
  }
  // Xiaomi + Google Pixel
  return 'android-standard'
}

// ── iPhone with Dynamic Island ────────────────────────────────────────────
function IPhoneDynamic({ h }: { h: number }) {
  // viewBox 0 0 48 84 — aspect ratio 4:7
  return (
    <svg width={h * 48 / 84} height={h} viewBox="0 0 48 84" fill="none" aria-hidden="true">
      {/* Body */}
      <rect x="2" y="0" width="44" height="84" rx="12" fill="#1a1a1a" />
      {/* Screen */}
      <rect x="4" y="2" width="40" height="80" rx="10" fill="#2d2d2d" />
      {/* Dynamic Island pill */}
      <rect x="17" y="7" width="14" height="5.5" rx="2.75" fill="#1a1a1a" />
      {/* Left buttons: mute + vol */}
      <rect x="0" y="20" width="2.5" height="5" rx="1" fill="#333" />
      <rect x="0" y="28" width="2.5" height="8" rx="1" fill="#333" />
      <rect x="0" y="39" width="2.5" height="8" rx="1" fill="#333" />
      {/* Right power button */}
      <rect x="45.5" y="24" width="2.5" height="12" rx="1" fill="#333" />
    </svg>
  )
}

// ── iPhone with notch ─────────────────────────────────────────────────────
function IPhoneNotch({ h }: { h: number }) {
  return (
    <svg width={h * 48 / 84} height={h} viewBox="0 0 48 84" fill="none" aria-hidden="true">
      {/* Body */}
      <rect x="2" y="0" width="44" height="84" rx="12" fill="#1a1a1a" />
      {/* Screen */}
      <rect x="4" y="2" width="40" height="80" rx="10" fill="#2d2d2d" />
      {/* Notch — wide teardrop shape */}
      <rect x="12" y="2" width="24" height="8" rx="0" fill="#1a1a1a" />
      <rect x="12" y="2" width="24" height="5" rx="2" fill="#1a1a1a" />
      <path d="M12 2 Q10 10 14 10 L34 10 Q38 10 36 2 Z" fill="#1a1a1a" />
      {/* Left buttons */}
      <rect x="0" y="20" width="2.5" height="5" rx="1" fill="#333" />
      <rect x="0" y="28" width="2.5" height="8" rx="1" fill="#333" />
      <rect x="0" y="39" width="2.5" height="8" rx="1" fill="#333" />
      {/* Right power button */}
      <rect x="45.5" y="24" width="2.5" height="12" rx="1" fill="#333" />
    </svg>
  )
}

// ── iPhone SE (compact, home button) ─────────────────────────────────────
function IPhoneSE({ h }: { h: number }) {
  // viewBox 0 0 44 78 — slightly shorter and wider bezels
  return (
    <svg width={h * 44 / 78} height={h} viewBox="0 0 44 78" fill="none" aria-hidden="true">
      {/* Body */}
      <rect x="2" y="0" width="40" height="78" rx="10" fill="#1a1a1a" />
      {/* Screen — smaller, more centered (thick bezels) */}
      <rect x="5" y="12" width="34" height="54" rx="3" fill="#2d2d2d" />
      {/* Top speaker */}
      <rect x="15" y="5.5" width="14" height="3" rx="1.5" fill="#333" />
      {/* Front camera dot */}
      <circle cx="34" cy="7" r="1.5" fill="#333" />
      {/* Home button circle */}
      <circle cx="22" cy="71" r="4.5" fill="#333" />
      <circle cx="22" cy="71" r="3" fill="#2a2a2a" />
      {/* Volume buttons left */}
      <rect x="0" y="22" width="2.5" height="7" rx="1" fill="#333" />
      <rect x="0" y="32" width="2.5" height="7" rx="1" fill="#333" />
      {/* Power button right */}
      <rect x="41.5" y="16" width="2.5" height="10" rx="1" fill="#333" />
    </svg>
  )
}

// ── Samsung standard (punch-hole camera) ─────────────────────────────────
function SamsungStandard({ h }: { h: number }) {
  // viewBox 0 0 46 84 — slightly flatter corners
  return (
    <svg width={h * 46 / 84} height={h} viewBox="0 0 46 84" fill="none" aria-hidden="true">
      {/* Body */}
      <rect x="2" y="0" width="42" height="84" rx="10" fill="#1a1a1a" />
      {/* Screen — very thin bezels */}
      <rect x="3.5" y="1.5" width="39" height="81" rx="9" fill="#2d2d2d" />
      {/* Punch-hole camera — top center */}
      <circle cx="23" cy="7.5" r="2.5" fill="#1a1a1a" />
      {/* Volume buttons left */}
      <rect x="0" y="25" width="2.5" height="9" rx="1" fill="#333" />
      <rect x="0" y="37" width="2.5" height="9" rx="1" fill="#333" />
      {/* Power/Bixby button right */}
      <rect x="43.5" y="28" width="2.5" height="13" rx="1" fill="#333" />
    </svg>
  )
}

// ── Samsung Galaxy Z Fold 6 ───────────────────────────────────────────────
// Folded (closed) portrait view
function SamsungFold({ h }: { h: number }) {
  // Folded: taller and narrower, visible hinge line at middle
  // viewBox 0 0 46 84
  return (
    <svg width={h * 46 / 84} height={h} viewBox="0 0 46 84" fill="none" aria-hidden="true">
      {/* Top half body */}
      <rect x="2" y="0" width="42" height="41" rx="10" fill="#1a1a1a" />
      {/* Bottom half body */}
      <rect x="2" y="43" width="42" height="41" rx="10" fill="#1a1a1a" />
      {/* Cover screen top half */}
      <rect x="3.5" y="1.5" width="39" height="38" rx="8" fill="#2d2d2d" />
      {/* Cover screen bottom half */}
      <rect x="3.5" y="44.5" width="39" height="37.5" rx="8" fill="#2d2d2d" />
      {/* Hinge gap */}
      <rect x="2" y="41" width="42" height="2" fill="#0a0a0a" />
      {/* Punch-hole camera on top half */}
      <circle cx="23" cy="7.5" r="2" fill="#1a1a1a" />
      {/* Volume buttons left */}
      <rect x="0" y="20" width="2.5" height="8" rx="1" fill="#333" />
      <rect x="0" y="31" width="2.5" height="8" rx="1" fill="#333" />
      {/* Power right */}
      <rect x="43.5" y="55" width="2.5" height="12" rx="1" fill="#333" />
    </svg>
  )
}

// ── Samsung Galaxy Z Flip 6 ───────────────────────────────────────────────
// Folded closed — compact square-ish shape
function SamsungFlip({ h }: { h: number }) {
  // Closed flip: ~square, hinge at middle
  // viewBox 0 0 40 42
  const aspect = 40 / 42
  return (
    <svg width={h * aspect} height={h} viewBox="0 0 40 42" fill="none" aria-hidden="true">
      {/* Top half */}
      <rect x="1" y="0" width="38" height="20" rx="9" fill="#1a1a1a" />
      {/* Bottom half */}
      <rect x="1" y="22" width="38" height="20" rx="9" fill="#1a1a1a" />
      {/* Cover display (small, top half) */}
      <rect x="4" y="3" width="32" height="14" rx="5" fill="#2d2d2d" />
      {/* Hinge */}
      <rect x="1" y="20" width="38" height="2" fill="#0a0a0a" />
      {/* Hinge detail lines */}
      <rect x="8" y="20.3" width="24" height="1.4" rx="0.7" fill="#222" />
      {/* Camera on cover display */}
      <circle cx="20" cy="10" r="2.5" fill="#1a1a1a" />
      {/* Volume buttons left */}
      <rect x="-0.5" y="26" width="2" height="6" rx="1" fill="#333" />
      {/* Power right */}
      <rect x="38.5" y="26" width="2" height="8" rx="1" fill="#333" />
    </svg>
  )
}

// ── Android standard (Pixel / Xiaomi punch-hole) ───────────────────────────
function AndroidStandard({ h }: { h: number }) {
  // viewBox 0 0 46 82
  return (
    <svg width={h * 46 / 82} height={h} viewBox="0 0 46 82" fill="none" aria-hidden="true">
      {/* Body — slightly rounder than Samsung */}
      <rect x="2" y="0" width="42" height="82" rx="11" fill="#1a1a1a" />
      {/* Screen */}
      <rect x="3.5" y="1.5" width="39" height="79" rx="9" fill="#2d2d2d" />
      {/* Punch-hole camera — top center */}
      <circle cx="23" cy="8" r="2.5" fill="#1a1a1a" />
      {/* Volume buttons left */}
      <rect x="0" y="24" width="2.5" height="9" rx="1" fill="#333" />
      <rect x="0" y="36" width="2.5" height="9" rx="1" fill="#333" />
      {/* Power button right */}
      <rect x="43.5" y="27" width="2.5" height="13" rx="1" fill="#333" />
    </svg>
  )
}

// ── Public component ──────────────────────────────────────────────────────
interface Props {
  device: Device
  height?: number
}

export default function DeviceSilhouette({ device, height = 80 }: Props) {
  const type = getSilhouetteType(device)
  switch (type) {
    case 'iphone-dynamic':  return <IPhoneDynamic h={height} />
    case 'iphone-notch':    return <IPhoneNotch h={height} />
    case 'iphone-se':       return <IPhoneSE h={height} />
    case 'samsung-standard':return <SamsungStandard h={height} />
    case 'samsung-fold':    return <SamsungFold h={height} />
    case 'samsung-flip':    return <SamsungFlip h={height} />
    case 'android-standard':return <AndroidStandard h={height} />
  }
}
