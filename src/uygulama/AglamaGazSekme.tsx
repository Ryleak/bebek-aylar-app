import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import {
  AGLAMA_COZUCU,
  BES_S_YONTEMI,
  GAZ_NE_ANLAMA_GELIR,
  GAZ_POZISYONLARI,
  ILU_MASAJ_ADIMLARI,
} from '../veri/aglamaGaz';
import { GazPozisyonCizim } from './Simgeler';

export function AglamaGazSekme(): JSX.Element {
  const [seciliAglamaId, setSeciliAglamaId] = useState<string>('gaz');
  const secili = AGLAMA_COZUCU.find((a) => a.id === seciliAglamaId) ?? AGLAMA_COZUCU[0]!;

  return (
    <div class="bolum">
      {/* İnteraktif Ağlama Çözücü */}
      <section class="kart">
        <div class="kart-baslik">
          <div>
            <h2>Bebeğim Neden Ağlıyor? (Anlık Çözücü)</h2>
            <p class="soluk" style={{ fontSize: '13.5px' }}>
              Şu an gözlemlediğiniz işarete dokunun; ne anlama geldiğini ve hemen ne yapabileceğinizi
              görün.
            </p>
          </div>
          <span class="rozet">8 Temel Neden</span>
        </div>

        <div class="aglama-secenekler" role="listbox" aria-label="Ağlama türleri">
          {AGLAMA_COZUCU.map((tip) => {
            const aktif = tip.id === secili.id;
            const tehlike = tip.kategori === 'hastalik';
            return (
              <button
                key={tip.id}
                type="button"
                role="option"
                aria-selected={aktif}
                class={`aglama-kart-btn ${aktif ? 'aktif' : ''} ${tehlike ? 'tehlike' : ''}`}
                onClick={() => setSeciliAglamaId(tip.id)}
              >
                <strong>{tip.baslik}</strong>
                <span>{tip.kisaIpucu}</span>
              </button>
            );
          })}
        </div>

        {/* Seçili Ağlama Detayı */}
        <article
          class={`kart ${secili.kategori === 'hastalik' ? 'kart-uyari' : ''}`}
          style={{ background: secili.kategori === 'hastalik' ? undefined : 'var(--yuz2)', boxShadow: 'none' }}
          aria-live="polite"
        >
          <div class="kart-baslik">
            <h3>{secili.baslik}</h3>
            <span class={`rozet ${secili.kategori === 'hastalik' ? 'uyari' : ''}`}>
              {secili.kisaIpucu}
            </span>
          </div>

          <p>
            <strong>Ses Özelliği:</strong> {secili.sesOzelligi}
          </p>
          <p>
            <strong>Ne Anlama Gelir?</strong> {secili.neAnlamaGelir}
          </p>

          <div class="iki-sutun">
            <div>
              <h4 style={{ fontSize: '14px', marginBottom: '6px' }}>Vücut Dili &amp; Belirtiler</h4>
              <ul class="liste">
                {secili.vucutDili.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: '14px', marginBottom: '6px' }}>Şimdi Ne Yapmalı?</h4>
              <ul class={`liste ${secili.kategori === 'hastalik' ? 'uyari' : ''}`}>
                {secili.neYapmali.map((y) => (
                  <li key={y}>{y}</li>
                ))}
              </ul>
            </div>
          </div>

          {secili.neZamanDoktor && (
            <p
              style={{
                padding: '10px 12px',
                borderRadius: '12px',
                background: 'var(--uyari-acik)',
                color: 'var(--uyari)',
                fontSize: '13.5px',
                fontWeight: 600,
              }}
            >
              Doktor Uyarısı: {secili.neZamanDoktor}
            </p>
          )}
        </article>
      </section>

      {/* Gaz Çıkarma Ne Anlama Gelir? */}
      <section class="kart">
        <div class="kart-baslik">
          <h2>Gaz Çıkarma Ne Anlama Gelir?</h2>
          <span class="rozet sicak">İlk 4 Ayın Ana Konusu</span>
        </div>
        <div class="uc-sutun">
          {GAZ_NE_ANLAMA_GELIR.map((g) => (
            <div
              key={g.baslik}
              style={{
                background: 'var(--yuz2)',
                padding: '14px',
                borderRadius: '14px',
                display: 'grid',
                gap: '6px',
                alignContent: 'start',
              }}
            >
              <h3 style={{ fontSize: '16px' }}>{g.baslik}</h3>
              <p class="soluk" style={{ fontSize: '13.5px' }}>
                {g.ozet}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Etkili Gaz Çıkarma Pozisyonu */}
      <section class="kart">
        <div class="kart-baslik">
          <h2>3 Etkili Gaz Çıkarma Pozisyonu</h2>
          <span class="rozet">Adım Adım</span>
        </div>
        <div class="uc-sutun">
          {GAZ_POZISYONLARI.map((poz) => (
            <article
              key={poz.id}
              style={{
                border: '1px solid var(--cizgi)',
                borderRadius: '16px',
                padding: '14px',
                display: 'grid',
                gap: '10px',
                alignContent: 'start',
              }}
            >
              <GazPozisyonCizim tip={poz.id} />
              <div>
                <h3 style={{ fontSize: '16px' }}>{poz.ad}</h3>
                <p class="soluk" style={{ fontSize: '12.5px', marginTop: '2px' }}>
                  {poz.neZamanUygun}
                </p>
              </div>
              <ul class="liste">
                {poz.adimlar.map((adim) => (
                  <li key={adim}>{adim}</li>
                ))}
              </ul>
              <p
                style={{
                  fontSize: '12.5px',
                  padding: '8px 10px',
                  borderRadius: '10px',
                  background: 'var(--ana-acik)',
                  color: 'var(--ana-yazi)',
                  fontWeight: 600,
                }}
              >
                İpucu: {poz.ipucu}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ILU Karın Masajı */}
      <section class="kart">
        <div class="kart-baslik">
          <div>
            <h2>“I Love U” (ILU) Gaz Masajı &amp; Bisiklet</h2>
            <p class="soluk" style={{ fontSize: '13.5px' }}>
              Beslenmeden en az 30 dk sonra, ılık ellerle saat yönünde (bağırsak akış yönü!) nazikçe
              uygulayın.
            </p>
          </div>
          <span class="rozet basari">Çok Etkili</span>
        </div>
        <div class="ilu-izgara">
          {ILU_MASAJ_ADIMLARI.map((adim) => (
            <div key={adim.harf} class="ilu-kart">
              <span class="ilu-harf">{adim.harf}</span>
              <strong style={{ fontSize: '14.5px' }}>{adim.baslik}</strong>
              <p class="soluk" style={{ fontSize: '13px' }}>
                {adim.aciklama}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Kolik ve 5S Sakinleştirme Yöntemi */}
      <section class="kart kart-sicak">
        <div class="kart-baslik">
          <div>
            <h2>Kolik &amp; 5S Sakinleştirme Yöntemi</h2>
            <p class="soluk" style={{ fontSize: '13.5px' }}>
              Özellikle 2–14. haftalardaki akşam ağlama nöbetlerinde sinir sistemini anne karnı
              güvenine döndürür.
            </p>
          </div>
          <span class="rozet sicak">Dr. Karp 5S</span>
        </div>
        <ul class="liste sicak">
          {BES_S_YONTEMI.map((item) => (
            <li key={item.s}>
              <strong>{item.s}:</strong> {item.detay}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
