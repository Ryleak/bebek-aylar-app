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
  { id: 'donemler', etiket: 'Ay & Yaş Dönemleri', kisa: 'Dönemler', ikon: () => <TakvimIkon /> },
  {
    id: 'uyku-beslenme',
    etiket: 'Uyku & Beslenme',
    kisa: 'Uyku/Mama',
    ikon: () => <UykuIkon />,
  },
  { id: 'aglama-gaz', etiket: 'Ağlama & Gaz', kisa: 'Ağlama/Gaz', ikon: () => <KalpIkon /> },
  { id: 'dis-saglik', etiket: 'Diş & Sağlık', kisa: 'Diş/Sağlık', ikon: () => <DisIkon /> },
  { id: 'buyume', etiket: 'Kız/Erkek Büyüme', kisa: 'Büyüme', ikon: () => <GrafikIkon /> },
];

interface HizliKonu {
  etiket: string;
  sekme: SekmeId;
  donemId?: string;
  uykuAlt?: 'uyku' | 'beslenme';
}

const HIZLI_KONULAR: HizliKonu[] = [
  { etiket: '3. Ay', sekme: 'donemler', donemId: '3-ay' },
  { etiket: '6. Ay Ek Gıda', sekme: 'donemler', donemId: '6-ay' },
  { etiket: '10. Ay', sekme: 'donemler', donemId: '10-ay' },
  { etiket: '8–10 Yaş', sekme: 'donemler', donemId: '8-10-yas' },
  { etiket: 'Uyku Saatleri', sekme: 'uyku-beslenme', uykuAlt: 'uyku' },
  { etiket: 'Emzirme & Anne Sütü', sekme: 'uyku-beslenme', uykuAlt: 'beslenme' },
  { etiket: 'Gaz & Kolik', sekme: 'aglama-gaz' },
  { etiket: 'Diş & Kaka Renkleri', sekme: 'dis-saglik' },
  { etiket: 'WHO Boy-Kilo', sekme: 'buyume' },
];

export function Uygulama(): JSX.Element {
  const [sekme, setSekme] = useState<SekmeId>('donemler');
  const [cinsiyet, setCinsiyet] = useState<Cinsiyet>('kiz');
  const [seciliDonemId, setSeciliDonemId] = useState<string>('3-ay');
  const [uykuAltBolum, setUykuAltBolum] = useState<'uyku' | 'beslenme'>('uyku');
  const [uykuAnahtar, setUykuAnahtar] = useState<number>(0);
  const [koyuTema, setKoyuTema] = useState<boolean>(false);

  useEffect(() => {
    setKoyuTema(document.documentElement.dataset.tema === 'koyu');
  }, []);

  const temaDegistir = () => {
    const yeni = !koyuTema;
    setKoyuTema(yeni);
    document.documentElement.dataset.tema = yeni ? 'koyu' : 'acik';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', yeni ? '#0f1419' : '#faf8f5');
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

  const hizliKonuAc = (konu: HizliKonu) => {
    if (konu.donemId) setSeciliDonemId(konu.donemId);
    if (konu.uykuAlt) {
      setUykuAltBolum(konu.uykuAlt);
      setUykuAnahtar((n) => n + 1);
    }
    sekmeyeGit(konu.sekme);
  };

  return (
    <div class="kabuk">
      {/* Üst Sabit Cam Çubuk */}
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
            {/* 1-Tık Kız / Erkek Seçici (WHO farkları için — Form/Input yok) */}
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
        {/* Tek Tık Hızlı Konu Geçiş Şeridi (Sıfır Input!) */}
        <div class="hizli-serit" aria-label="Popüler konulara hızlı geçiş">
          <div class="hap-serit">
            {HIZLI_KONULAR.map((k) => (
              <button
                key={k.etiket}
                type="button"
                class="hap ikincil"
                style={{ minHeight: '34px', padding: '5px 12px', fontSize: '12.5px' }}
                onClick={() => hizliKonuAc(k)}
              >
                {k.etiket}
              </button>
            ))}
          </div>
        </div>

        {/* Aktif Sekme İçeriği */}
        {sekme === 'donemler' && (
          <DonemlerSekme
            seciliDonemId={seciliDonemId}
            cinsiyet={cinsiyet}
            onDonemSec={setSeciliDonemId}
          />
        )}

        {sekme === 'uyku-beslenme' && (
          <UykuBeslenmeSekme
            key={uykuAnahtar}
            seciliAy={seciliDonem.ayOrta}
            baslangicAltBolum={uykuAltBolum}
          />
        )}

        {sekme === 'aglama-gaz' && <AglamaGazSekme />}

        {sekme === 'dis-saglik' && <DisSaglikSekme />}

        {sekme === 'buyume' && (
          <BuyumeAraclarSekme cinsiyet={cinsiyet} onCinsiyetDegistir={setCinsiyet} />
        )}

        {/* Tıbbi Bilgilendirme Alt Notu */}
        <footer class="alt-not">
          <strong>Tıbbi Bilgilendirme Notu:</strong> Bu rehber WHO (Dünya Sağlık Örgütü), CDC &amp;
          AAP (Amerikan Pediatri Akademisi) ve T.C. Sağlık Bakanlığı güncel kılavuzları temel
          alınarak bilgilendirme amacıyla hazırlanmıştır; doktor muayenesinin yerini tutmaz. Her
          çocuğun gelişim hızı kendine özgüdür.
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
