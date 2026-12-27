import type { JSX } from 'preact';
import type { EvreGrupId } from '../veri/tipler';

/**
 * 6 yaşam evresi için sıcak İskandinav editoryal vektör illüstrasyonları.
 * Her çizim, seçili dönemin ruhunu yansıtan yumuşak botanik ve toprak tonlarını kullanır.
 */
export function EvreCizimi({ grup }: { grup: EvreGrupId }): JSX.Element {
  if (grup === '0-3-ay') {
    // Kundakta huzurla uyuyan yenidoğan + hilal ve yıldızlar
    return (
      <svg viewBox="0 0 180 140" class="evre-svg" aria-hidden="true">
        <defs>
          <radialGradient id="bg03" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="#f6e7d2" />
            <stop offset="100%" stop-color="#f6e7d2" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle cx="92" cy="70" r="64" fill="url(#bg03)" />
        {/* Hilal ve yıldızlar */}
        <path d="M138 24a12 12 0 1 0 11 16 9.5 9.5 0 0 1-11-16Z" fill="#d9924c" opacity="0.85" />
        <circle cx="42" cy="34" r="2.5" fill="#d9924c" opacity="0.7" />
        <circle cx="56" cy="24" r="1.8" fill="#2f5d50" opacity="0.45" />
        <circle cx="148" cy="54" r="2" fill="#2f5d50" opacity="0.4" />
        {/* Yumuşak bulut yastık */}
        <ellipse cx="92" cy="112" rx="58" ry="12" fill="#e7dfd2" />
        {/* Kundak gövde */}
        <path
          d="M52 94c0-18 16-30 40-30s40 12 40 30c0 12-12 20-40 20s-40-8-40-20Z"
          fill="#2f5d50"
        />
        <path
          d="M62 84c14 6 44 6 60-2"
          stroke="#e8f1ee"
          stroke-width="2.2"
          stroke-linecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M66 98c16-4 38-2 54 4"
          stroke="#e8f1ee"
          stroke-width="2"
          stroke-linecap="round"
          fill="none"
          opacity="0.4"
        />
        {/* Bebek başı */}
        <circle cx="72" cy="68" r="22" fill="#f7d7bd" />
        <path d="M68 47c4-4 10-3 12 1" stroke="#7c5640" stroke-width="2.2" stroke-linecap="round" fill="none" />
        {/* Kapalı huzurlu gözler & pembe yanak */}
        <path d="M62 69c2.5 2.4 5.5 2.4 8 0" stroke="#4a372c" stroke-width="1.9" stroke-linecap="round" fill="none" />
        <path d="M76 69c2.5 2.4 5.5 2.4 8 0" stroke="#4a372c" stroke-width="1.9" stroke-linecap="round" fill="none" />
        <circle cx="59" cy="74" r="3.4" fill="#e5989b" opacity="0.55" />
        <circle cx="86" cy="74" r="3.4" fill="#e5989b" opacity="0.55" />
        <path d="M70 76c2 1.8 4.5 1.8 6.5 0" stroke="#7c5640" stroke-width="1.8" stroke-linecap="round" fill="none" />
      </svg>
    );
  }

  if (grup === '4-6-ay') {
    // İlk ek gıda kasesi, kaşık ve oyun çıngırağı
    return (
      <svg viewBox="0 0 180 140" class="evre-svg" aria-hidden="true">
        <circle cx="92" cy="70" r="62" fill="#f3ebe0" />
        <ellipse cx="92" cy="114" rx="54" ry="10" fill="#e4dacb" />
        {/* Sıcak püre kasesi */}
        <path d="M46 74h86a43 38 0 0 1-86 0Z" fill="#c86d3b" />
        <ellipse cx="89" cy="74" rx="43" ry="10" fill="#e6a96b" />
        <ellipse cx="89" cy="74" rx="34" ry="6.5" fill="#f7d8a8" />
        {/* Ahşap bebek kaşığı */}
        <path d="M112 72l26-34" stroke="#7c5640" stroke-width="5.5" stroke-linecap="round" />
        <ellipse cx="141" cy="34" rx="8" ry="11" transform="rotate(38 141 34)" fill="#9c7256" />
        {/* Avokado / yeşil yaprak detayı */}
        <circle cx="52" cy="46" r="14" fill="#2f5d50" />
        <circle cx="52" cy="48" r="9.5" fill="#c7deb8" />
        <circle cx="52" cy="50" r="4.5" fill="#8b5a3c" />
        {/* Küçük buhar/yıldız dokunuşları */}
        <path d="M78 52c-2-5 2-9 0-14M94 50c-2-5 2-9 0-14" stroke="#c86d3b" stroke-width="2" stroke-linecap="round" opacity="0.55" fill="none" />
      </svg>
    );
  }

  if (grup === '7-12-ay') {
    // Ahşap blok kulesi ve ilk keşif adımları
    return (
      <svg viewBox="0 0 180 140" class="evre-svg" aria-hidden="true">
        <circle cx="92" cy="70" r="62" fill="#eaf1ee" />
        <ellipse cx="92" cy="116" rx="56" ry="10" fill="#d9e4df" />
        {/* Alt ahşap blok */}
        <rect x="44" y="78" width="40" height="36" rx="8" fill="#2f5d50" />
        <circle cx="64" cy="96" r="9" fill="#eaf1ee" opacity="0.85" />
        {/* Sağ blok */}
        <rect x="90" y="78" width="40" height="36" rx="8" fill="#c86d3b" />
        <path d="M110 88l8 16h-16l8-16Z" fill="#fdf4e7" opacity="0.9" />
        {/* Üst blok */}
        <rect x="67" y="42" width="40" height="36" rx="8" fill="#e6b655" />
        <rect x="79" y="54" width="16" height="12" rx="3" fill="#fffaf0" opacity="0.9" />
        {/* Çıngırak top */}
        <circle cx="138" cy="52" r="12" fill="#b84a6f" opacity="0.85" />
        <circle cx="134" cy="48" r="3" fill="#ffffff" opacity="0.55" />
      </svg>
    );
  }

  if (grup === '1-2-yas') {
    // İlk adımlar, ahşap itme oyuncak & keşif
    return (
      <svg viewBox="0 0 180 140" class="evre-svg" aria-hidden="true">
        <circle cx="92" cy="70" r="62" fill="#f7eee6" />
        <ellipse cx="92" cy="115" rx="58" ry="10" fill="#e6d9cc" />
        {/* Ahşap oyuncak ördek/araba */}
        <rect x="48" y="64" width="84" height="36" rx="16" fill="#2f5d50" />
        <path d="M68 64c4-18 14-26 30-26h8c12 0 20 10 22 26" fill="#e6b655" />
        <circle cx="106" cy="52" r="3" fill="#1f1c18" />
        {/* Tekerlekler */}
        <circle cx="68" cy="102" r="13" fill="#c86d3b" />
        <circle cx="68" cy="102" r="5" fill="#fbf8f3" />
        <circle cx="114" cy="102" r="13" fill="#c86d3b" />
        <circle cx="114" cy="102" r="5" fill="#fbf8f3" />
        {/* Küçük çekme ipi */}
        <path d="M132 82c12 0 18-6 22-14" stroke="#7c5640" stroke-width="2.4" stroke-linecap="round" fill="none" />
        <circle cx="155" cy="66" r="4" fill="#c86d3b" />
      </svg>
    );
  }

  if (grup === '3-5-yas') {
    // Hayal gücü: resim paleti, boya kalemi & masal kitabı
    return (
      <svg viewBox="0 0 180 140" class="evre-svg" aria-hidden="true">
        <circle cx="92" cy="70" r="62" fill="#eef3ec" />
        <ellipse cx="92" cy="116" rx="56" ry="10" fill="#dce5d9" />
        {/* Açık resimli kitap */}
        <path d="M40 54c18-6 36-4 50 6 14-10 32-12 50-6v52c-18-6-36-4-50 6-14-10-32-12-50-6V54Z" fill="#ffffff" stroke="#2f5d50" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M90 60v52" stroke="#2f5d50" stroke-width="2" />
        {/* Sol sayfada güneş */}
        <circle cx="65" cy="78" r="9" fill="#e6b655" />
        {/* Sağ sayfada satırlar */}
        <path d="M102 72h26M102 82h22M102 92h18" stroke="#c86d3b" stroke-width="3" stroke-linecap="round" opacity="0.7" />
        {/* Uçan küçük yıldızlar */}
        <path d="M90 26l2.5 5 5.5.8-4 3.8.9 5.4-4.9-2.5-4.9 2.5.9-5.4-4-3.8 5.5-.8 2.5-5Z" fill="#c86d3b" />
      </svg>
    );
  }

  // 6–10 yaş: Okul, bilim, spor ve bağımsız keşif
  return (
    <svg viewBox="0 0 180 140" class="evre-svg" aria-hidden="true">
      <circle cx="92" cy="70" r="62" fill="#edf1f7" />
      <ellipse cx="92" cy="116" rx="56" ry="10" fill="#d9e1ed" />
      {/* Dünya küresi & pusula hissi */}
      <circle cx="88" cy="64" r="32" fill="#34659c" />
      <path d="M68 54c10-6 22-4 26 4 4 8-4 14 2 20 5 5 14 2 18-6" stroke="#7fb69e" stroke-width="11" stroke-linecap="round" fill="none" />
      <path d="M62 82c12 18 40 18 52 0" stroke="#2f5d50" stroke-width="3.2" fill="none" stroke-linecap="round" />
      <path d="M88 96v14M72 110h32" stroke="#2f5d50" stroke-width="3.5" stroke-linecap="round" />
      {/* Yıldız / keşif ışıltısı */}
      <circle cx="136" cy="40" r="7" fill="#e6b655" />
      <circle cx="48" cy="42" r="4" fill="#c86d3b" opacity="0.8" />
    </svg>
  );
}

/** 24 saatlik uyku/uyanıklık ritmini görselleştiren renkli şerit */
export function GunlukUykuSeridi({
  toplamMin,
  toplamMax,
  gunduzSayisi,
}: {
  toplamMin: number;
  toplamMax: number;
  gunduzSayisi: number;
}): JSX.Element {
  const uykuOrt = (toplamMin + toplamMax) / 2;
  const uykuYuzde = Math.round((uykuOrt / 24) * 100);
  const uyanikYuzde = 100 - uykuYuzde;

  return (
    <div class="ritim-serit-kutu">
      <div class="ritim-ust">
        <span>24 Saatlik Denge</span>
        <span class="rakam">
          <strong style={{ color: 'var(--ana-yazi)' }}>
            {toplamMin}–{toplamMax} sa uyku
          </strong>{' '}
          · {gunduzSayisi > 0 ? `${gunduzSayisi} gündüz uykusu` : 'gece uykusu'}
        </span>
      </div>
      <div class="ritim-cubuk" aria-hidden="true">
        <div class="ritim-parca gece" style={{ width: `${Math.round(uykuYuzde * 0.65)}%` }} />
        <div class="ritim-parca uyanik" style={{ width: `${uyanikYuzde}%` }} />
        {gunduzSayisi > 0 && (
          <div class="ritim-parca gunduz" style={{ width: `${Math.round(uykuYuzde * 0.35)}%` }} />
        )}
      </div>
      <div class="ritim-lejant">
        <span>● Gece uykusu</span>
        {gunduzSayisi > 0 && <span>● Gündüz uykuları</span>}
        <span>● Aktif oyun &amp; beslenme</span>
      </div>
    </div>
  );
}
