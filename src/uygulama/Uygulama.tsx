import { useEffect, useState } from 'preact/hooks';
import type { JSX } from 'preact';
import { UYGULAMA } from '../lib/kimlik';
import type { SekmeId } from '../lib/yardimcilar';
import { GELISIM_DONEMLERI } from '../veri/donemler';
import type { Cinsiyet } from '../veri/tipler';
import { DonemlerSekme } from './DonemlerSekme';
import { UykuBeslenmeSekme } from './UykuBeslenmeSekme';
import { AglamaGazSekme } from './AglamaGazSekme';
import { DisSaglikSekme } from './DisSaglikSekme';
import { BuyumeAraclarSekme } from './BuyumeAraclarSekme';
import {
  AyIkon,
  BebekLogoIkon,
  DisIkon,
  GrafikIkon,
  GunesIkon,
  KalpIkon,
  TakvimIkon,
  UykuIkon,
} from './Simgeler';

const SEKMELER: Array<{
  id: SekmeId;
  etiket: string;
  kisa: string;
  ikon: () => JSX.Element;
}> = [
  { id: 'donemler', etiket: 'Ay & Yaş', kisa: 'Ay & Yaş', ikon: () => <TakvimIkon /> },
  { id: 'uyku-beslenme', etiket: 'Uyku & Yemek', kisa: 'Uyku/Yemek', ikon: () => <UykuIkon /> },
  { id: 'aglama-gaz', etiket: 'Ağlama & Gaz', kisa: 'Ağlama/Gaz', ikon: () => <KalpIkon /> },
  { id: 'dis-saglik', etiket: 'Diş & Sağlık', kisa: 'Diş/Sağlık', ikon: () => <DisIkon /> },
  { id: 'buyume', etiket: 'Büyüme', kisa: 'Büyüme', ikon: () => <GrafikIkon /> },
];

export function Uygulama(): JSX.Element {
  const [sekme, setSekme] = useState<SekmeId>('donemler');
  const [cinsiyet, setCinsiyet] = useState<Cinsiyet>('kiz');
  const [seciliDonemId, setSeciliDonemId] = useState<string>('3-ay');
  const [koyuTema, setKoyuTema] = useState<boolean>(false);

  useEffect(() => {
    setKoyuTema(document.documentElement.dataset.tema === 'koyu');
  }, []);

  const temaDegistir = () => {
    const yeni = !koyuTema;
    setKoyuTema(yeni);
    document.documentElement.dataset.tema = yeni ? 'koyu' : 'acik';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', yeni ? '#151412' : '#fbf8f3');
    try {
      localStorage.setItem(UYGULAMA.temaAnahtar, yeni ? 'koyu' : 'acik');
    } catch {
      // Depolama kısıtlıysa sessizce devam edilir.
    }
  };

  const seciliDonem =
    GELISIM_DONEMLERI.find((d) => d.id === seciliDonemId) ?? GELISIM_DONEMLERI[3]!;

  const sekmeyeGit = (yeniSekme: SekmeId) => {
    setSekme(yeniSekme);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div class="kabuk">
      {/* Sade Sabit Üst Çubuk */}
      <header class="ust-cubuk">
        <div class="ust-ic">
          <div class="marka">
            <span class="marka-logo">
              <BebekLogoIkon />
            </span>
            <div class="marka-yazi">
              <span class="marka-ad">{UYGULAMA.ad}</span>
              <span class="marka-alt">0–10 Yaş Rehberi</span>
            </div>
          </div>

          <div class="ust-aksiyonlar">
            {/* Tüm sitedeki TEK Kız / Erkek seçici */}
            <div class="cinsiyet-mini" role="group" aria-label="Kız veya erkek referans seçimi">
              <button
                type="button"
                class={cinsiyet === 'kiz' ? 'aktif kiz' : ''}
                aria-pressed={cinsiyet === 'kiz'}
                onClick={() => setCinsiyet('kiz')}
              >
                Kız
              </button>
              <button
                type="button"
                class={cinsiyet === 'erkek' ? 'aktif erkek' : ''}
                aria-pressed={cinsiyet === 'erkek'}
                onClick={() => setCinsiyet('erkek')}
              >
                Erkek
              </button>
            </div>

            <button
              type="button"
              class="ikon-dugme"
              aria-label={koyuTema ? 'Açık temaya geç' : 'Gece moduna geç'}
              title={koyuTema ? 'Açık tema' : 'Gece okuma modu'}
              onClick={temaDegistir}
            >
              {koyuTema ? <GunesIkon /> : <AyIkon />}
            </button>
          </div>
        </div>

        {/* Masaüstü Sekme Çubuğu */}
        <nav class="masaustu-nav" aria-label="Ana bölümler">
          {SEKMELER.map((s) => (
            <button
              key={s.id}
              type="button"
              class={`masaustu-sekme ${sekme === s.id ? 'aktif' : ''}`}
              aria-current={sekme === s.id ? 'page' : undefined}
              onClick={() => sekmeyeGit(s.id)}
            >
              {s.ikon()}
              <span>{s.etiket}</span>
            </button>
          ))}
        </nav>
      </header>

      <main class="ana-alan">
        {sekme === 'donemler' && (
          <DonemlerSekme
            seciliDonemId={seciliDonemId}
            cinsiyet={cinsiyet}
            onDonemSec={setSeciliDonemId}
          />
        )}

        {sekme === 'uyku-beslenme' && <UykuBeslenmeSekme seciliAy={seciliDonem.ayOrta} />}

        {sekme === 'aglama-gaz' && <AglamaGazSekme />}

        {sekme === 'dis-saglik' && <DisSaglikSekme />}

        {sekme === 'buyume' && <BuyumeAraclarSekme cinsiyet={cinsiyet} />}

        <footer class="alt-not">
          <p>
            <strong>Bilgilendirme:</strong> WHO, CDC &amp; AAP, T.C. Sağlık Bakanlığı, NHS Start for
            Life, NICE, Raising Children Network, ESPGHAN, AAPD, ERC &amp; Kızılhaç ilk yardım
            kılavuzları ile Harvard Center on the Developing Child, Dr. Ronald Barr (PURPLE Crying),
            Dr. Dan Siegel, Ellyn Satter ve Dr. Harvey Karp yaklaşımlarına dayalı genel bilgi
            rehberidir; doktor muayenesinin yerini tutmaz.
          </p>
          <div class="alt-yazar">
            <strong>Muhammed AK</strong>
            <div class="alt-linkler">
              <a
                href="https://www.instagram.com/muhammmedak"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/in/muhammed-ak"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a href="https://github.com/Ryleak" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* Mobil Alt Tab Bar */}
      <nav class="alt-nav" aria-label="Mobil alt gezinme">
        {SEKMELER.map((s) => (
          <button
            key={s.id}
            type="button"
            class={`alt-sekme ${sekme === s.id ? 'aktif' : ''}`}
            aria-current={sekme === s.id ? 'page' : undefined}
            onClick={() => sekmeyeGit(s.id)}
          >
            {s.ikon()}
            <span>{s.kisa}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
