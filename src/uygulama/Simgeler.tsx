import type { JSX } from 'preact';

interface IkonProps {
  boyut?: number;
}

export function BebekLogoIkon({ boyut = 20 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2" />
      <circle cx="9.2" cy="10.8" r="1.2" fill="currentColor" />
      <circle cx="14.8" cy="10.8" r="1.2" fill="currentColor" />
      <path d="M9.5 14.5c.8 1.2 1.6 1.7 2.5 1.7s1.7-.5 2.5-1.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
      <path d="M12 3.5c.3-1.3 1.4-2 2.7-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  );
}

export function TakvimIkon({ boyut = 19 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="3.5" stroke="currentColor" stroke-width="1.9" />
      <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
      <circle cx="8.5" cy="14.5" r="1.2" fill="currentColor" />
      <circle cx="12" cy="14.5" r="1.2" fill="currentColor" />
      <circle cx="15.5" cy="14.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function UykuIkon({ boyut = 19 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" />
      <path d="M15 4h3l-3 3.5h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
}

export function SaatIkon({ boyut = 16 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
}

export function TartiIkon({ boyut = 16 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="15" rx="3.5" stroke="currentColor" stroke-width="2" />
      <path d="M8.5 10.5a3.5 3.5 0 0 1 7 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
      <path d="M12 10.5l1.8-2.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
    </svg>
  );
}

export function CetvelIkon({ boyut = 16 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="7" y="3" width="10" height="18" rx="2.5" stroke="currentColor" stroke-width="2" />
      <path d="M7 8h4M7 12h3M7 16h4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
    </svg>
  );
}

export function KalpIkon({ boyut = 19 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20s-7-4.6-8.8-8.7C1.9 8.2 3.8 5 7 5c1.9 0 3.6 1 5 2.7C13.4 6 15.1 5 17 5c3.2 0 5.1 3.2 3.8 6.3C19 15.4 12 20 12 20Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" />
    </svg>
  );
}

export function DisIkon({ boyut = 19 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7.5 4.2C5.2 4.2 3.8 6.4 4.3 9c.5 2.6 1.5 5.2 2 8.4.3 1.7 1.3 2.6 2.2 2.6 1 0 1.4-1.3 1.9-3 .4-1.3.9-2 1.6-2s1.2.7 1.6 2c.5 1.7.9 3 1.9 3 .9 0 1.9-.9 2.2-2.6.5-3.2 1.5-5.8 2-8.4.5-2.6-.9-4.8-3.2-4.8-1.8 0-3 .8-4.5.8s-2.7-.8-4.5-.8Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" />
    </svg>
  );
}

export function GrafikIkon({ boyut = 19 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 19V5M4 19h16" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
      <path d="M7 15.5c2.5-1 4.2-4.8 6.5-5.5 2-.6 3.5-2.2 5.5-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      <circle cx="13.5" cy="10" r="1.8" fill="currentColor" />
    </svg>
  );
}

export function YildizIkon({ boyut = 18 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m12 3.5 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8L12 3.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" />
    </svg>
  );
}

export function KontrolIkon({ boyut = 18 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.9" />
      <path d="m8.5 12.3 2.3 2.3 4.7-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
}

export function KaseIkon({ boyut = 18 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 11h16a8 8 0 0 1-16 0Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" />
      <path d="M9 19h6M14 5l3 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
    </svg>
  );
}

export function UyariKalkanIkon({ boyut = 18 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3.5 5 6.5v5.3c0 4.5 3 7.8 7 8.9 4-1.1 7-4.4 7-8.9V6.5l-7-3Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" />
      <path d="M12 8.5v4.2M12 15.8h.01" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
    </svg>
  );
}

export function DamlaIkon({ boyut = 18 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3.5C9 8 6.5 11.2 6.5 14.5a5.5 5.5 0 0 0 11 0C17.5 11.2 15 8 12 3.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" />
    </svg>
  );
}

export function GunesIkon({ boyut = 18 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.9" />
      <path d="M12 2.5v2M12 19.5v2M4.5 12h-2M21.5 12h-2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
    </svg>
  );
}

export function AyIkon({ boyut = 18 }: IkonProps): JSX.Element {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" />
    </svg>
  );
}

/** Gaz çıkarma pozisyonları için sade, anlaşılır şematik SVG çizimleri */
export function GazPozisyonCizim({ tip }: { tip: string }): JSX.Element {
  if (tip === 'omuz') {
    return (
      <svg viewBox="0 0 120 74" class="grafik-svg" style={{ maxWidth: '120px' }} aria-hidden="true">
        <rect width="120" height="74" rx="12" fill="var(--ana-acik)" />
        <circle cx="46" cy="24" r="10" fill="var(--ana)" fill-opacity="0.22" stroke="var(--ana)" stroke-width="2" />
        <path d="M36 62V42c0-5 4-9 10-9h6c5 0 9 4 9 9v20" stroke="var(--ana)" stroke-width="2.2" fill="none" stroke-linecap="round" />
        <circle cx="67" cy="26" r="7" fill="var(--sicak)" fill-opacity="0.22" stroke="var(--sicak)" stroke-width="2" />
        <path d="M62 34c-2 7-2 15 2 22h11c2-6 1-14-3-21" stroke="var(--sicak)" stroke-width="2.2" fill="none" stroke-linecap="round" />
        <path d="M84 42l5-6m-5 12l6-4" stroke="var(--ana)" stroke-width="2" stroke-linecap="round" />
      </svg>
    );
  }
  if (tip === 'kucak-oturma') {
    return (
      <svg viewBox="0 0 120 74" class="grafik-svg" style={{ maxWidth: '120px' }} aria-hidden="true">
        <rect width="120" height="74" rx="12" fill="var(--ana-acik)" />
        <circle cx="62" cy="22" r="8" fill="var(--sicak)" fill-opacity="0.22" stroke="var(--sicak)" stroke-width="2" />
        <path d="M60 31c-6 8-6 18 0 25h14" stroke="var(--sicak)" stroke-width="2.4" fill="none" stroke-linecap="round" />
        <path d="M36 58h48" stroke="var(--ana)" stroke-width="2.6" stroke-linecap="round" />
        <path d="M44 38c6 0 10-4 13-8" stroke="var(--ana)" stroke-width="2.2" fill="none" stroke-linecap="round" />
        <path d="M78 36l6-5m-5 11l6-3" stroke="var(--ana)" stroke-width="2" stroke-linecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 74" class="grafik-svg" style={{ maxWidth: '120px' }} aria-hidden="true">
      <rect width="120" height="74" rx="12" fill="var(--ana-acik)" />
      <path d="M20 46h76" stroke="var(--ana)" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="38" cy="34" r="7.5" fill="var(--sicak)" fill-opacity="0.22" stroke="var(--sicak)" stroke-width="2" />
      <path d="M46 37c12-4 28-3 42 4" stroke="var(--sicak)" stroke-width="2.4" fill="none" stroke-linecap="round" />
      <path d="M58 24c4-3 10-3 14 0" stroke="var(--ana)" stroke-width="2" fill="none" stroke-linecap="round" />
    </svg>
  );
}
