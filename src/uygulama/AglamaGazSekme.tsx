import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import {
  AGLAMA_COZUCU,
  BES_S_YONTEMI,
  GAZ_NE_ANLAMA_GELIR,
  GAZ_POZISYONLARI,
  ILU_MASAJ_ADIMLARI,
} from '../veri/aglamaGaz';
import {
  ACLIK_ISARETLERI,
  AGLAMA_EGRISI,
  SESLERE_GORE_AGLAMA,
  SIEGEL_BAG_KUR_ADIMLARI,
  YAS_KRIZLERI,
} from '../veri/krizVeIlkYardim';
import { MaddeListesi } from './MaddeListesi';
import {
  GazPozisyonCizim,
  KalpIkon,
  KontrolIkon,
  SaatIkon,
  UyariKalkanIkon,
  YildizIkon,
} from './Simgeler';

const KISA_AGLAMA_AD: Record<string, string> = {
  aclik: 'Açlık',
  gaz: 'Gaz / Sancı',
  uyku: 'Uykusuzluk',
  rahatsizlik: 'Bez / Sıcaklık',
  kolik: 'Kolik',
  dis: 'Diş Çıkarma',
  temas: 'Kucak / Güven',
  hastalik: 'Hastalık / Acil',
};

export function AglamaGazSekme(): JSX.Element {
  const [altBolum, setAltBolum] = useState<'aglama' | 'egri' | 'kriz' | 'gaz' | 'kolik'>('aglama');
  const [seciliAglamaId, setSeciliAglamaId] = useState<string>('gaz');
  const [seciliKrizId, setSeciliKrizId] = useState<string>('kriz-2-yas');

  const secili = AGLAMA_COZUCU.find((a) => a.id === seciliAglamaId) ?? AGLAMA_COZUCU[0]!;
  const seciliKriz = YAS_KRIZLERI.find((k) => k.id === seciliKrizId) ?? YAS_KRIZLERI[4]!;

  return (
    <div class="bolum">
      {/* 5 Editoryal İç Sekme */}
      <div class="ic-sekmeler" role="tablist" aria-label="Ağlama, kriz ve gaz sekmeleri">
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'aglama'}
          class={altBolum === 'aglama' ? 'aktif' : ''}
          onClick={() => setAltBolum('aglama')}
        >
          Neden Ağlıyor?
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'egri'}
          class={altBolum === 'egri' ? 'aktif' : ''}
          onClick={() => setAltBolum('egri')}
        >
          Ağlama Eğrisi &amp; Açlık
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'kriz'}
          class={altBolum === 'kriz' ? 'aktif' : ''}
          onClick={() => setAltBolum('kriz')}
        >
          Öfke &amp; Yaş Krizleri
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'gaz'}
          class={altBolum === 'gaz' ? 'aktif' : ''}
          onClick={() => setAltBolum('gaz')}
        >
          Gaz &amp; ILU Masaj
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'kolik'}
          class={altBolum === 'kolik' ? 'aktif' : ''}
          onClick={() => setAltBolum('kolik')}
        >
          Kolik &amp; 5S
        </button>
      </div>

      {/* 1. NEDEN AĞLIYOR? + 5 REFLEKS SESİ */}
      {altBolum === 'aglama' && (
        <>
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
                  {KISA_AGLAMA_AD[tip.id] ?? tip.baslik}
                </button>
              );
            })}
          </div>

          <article
            class={`kart ${secili.kategori === 'hastalik' ? 'kart-uyari' : ''}`}
            aria-live="polite"
          >
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class={`ikon-rozet ${secili.kategori === 'hastalik' ? 'uyari' : ''}`}>
                  {secili.kategori === 'hastalik' ? <UyariKalkanIkon /> : <KalpIkon />}
                </span>
                <h2>{secili.baslik}</h2>
              </div>
              <span class={`rozet ${secili.kategori === 'hastalik' ? 'uyari' : ''}`}>
                {secili.kisaIpucu}
              </span>
            </div>

            <div class="mini-kart">
              <p style={{ fontSize: '14.5px' }}>
                <strong>Ses: </strong>
                {secili.sesOzelligi}
              </p>
              <p class="soluk" style={{ fontSize: '14px' }}>
                {secili.neAnlamaGelir}
              </p>
            </div>

            <div class="iki-sutun">
              <div>
                <h3 style={{ marginBottom: '8px' }}>Belirtiler</h3>
                <MaddeListesi maddeler={secili.vucutDili} numarali={false} />
              </div>
              <div>
                <h3 style={{ marginBottom: '8px' }}>Şimdi Ne Yapmalı?</h3>
                <MaddeListesi
                  maddeler={secili.neYapmali}
                  ton={secili.kategori === 'hastalik' ? 'uyari' : 'ana'}
                />
              </div>
            </div>

            {secili.neZamanDoktor && (
              <p
                style={{
                  padding: '11px 13px',
                  borderRadius: '12px',
                  background: 'var(--uyari-acik)',
                  color: 'var(--uyari)',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                Doktor Uyarısı: {secili.neZamanDoktor}
              </p>
            )}
          </article>

          <section class="kart kart-kum">
            <div class="kart-ust">
              <h3>0–3 Ay Seslere Göre Ağlama İpuçları (Dunstan Refleks Sesleri)</h3>
              <span class="rozet">Pratik İpucu</span>
            </div>
            <div class="mini-izgara">
              {SESLERE_GORE_AGLAMA.map((s) => (
                <div key={s.ses} class="mini-kart" style={{ background: 'var(--yuz)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px' }}>
                    <strong style={{ color: 'var(--ana-yazi)', fontSize: '16px' }}>{s.ses}</strong>
                    <span class="rozet">{s.anlam}</span>
                  </div>
                  <p class="soluk" style={{ fontSize: '12.5px' }}>
                    {s.aciklama}
                  </p>
                </div>
              ))}
            </div>
            <p class="soluk" style={{ fontSize: '12.5px' }}>
              Not: Ses ipuçları tıbbi tanı aracı değildir; bebeğin vücut dili, beslenme saati ve bez
              durumuyla birlikte değerlendirildiğinde çok işe yarar.
            </p>
          </section>
        </>
      )}

      {/* 2. AY AY AĞLAMA EĞRİSİ (PURPLE CRYING) & BEBEK AÇ MI? */}
      {altBolum === 'egri' && (
        <>
          <section class="kart">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet sicak">
                  <SaatIkon />
                </span>
                <div>
                  <h2>Bebek Aç mı? (Erken · Orta · Geç İşaretler)</h2>
                  <p class="soluk" style={{ fontSize: '13.5px', marginTop: '2px' }}>
                    NHS &amp; AAP: Ağlama geç bir açlık işaretidir; erken işaretleri yakalamak gazı
                    ve stresi azaltır.
                  </p>
                </div>
              </div>
            </div>

            <div class="uc-sutun">
              {ACLIK_ISARETLERI.map((a) => (
                <div key={a.asama} class="mini-kart" style={{ gap: '8px' }}>
                  <div class="kart-ust">
                    <strong>{a.asama}</strong>
                    <span class={`rozet ${a.ton}`}>{a.etiket}</span>
                  </div>
                  <MaddeListesi
                    maddeler={a.belirtiler}
                    ton={a.ton === 'uyari' ? 'uyari' : a.ton === 'sicak' ? 'sicak' : 'ana'}
                    numarali={false}
                  />
                  <p class="soluk" style={{ fontSize: '12.5px', paddingTop: '6px', borderTop: '1px solid var(--cizgi)' }}>
                    {a.ipucu}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section class="kart kart-kum">
            <div class="kart-ust">
              <div>
                <h2>Ay Ay Ağlama Sıklığı &amp; Neye İşaret Eder?</h2>
                <p class="soluk" style={{ fontSize: '13.5px', marginTop: '2px' }}>
                  Dr. Ronald Barr / Normal Bebek Ağlama Eğrisi (PURPLE Crying): 6–8. haftada zirve
                  yapar, 3–4. ayda hızla düşer.
                </p>
              </div>
              <span class="rozet sicak">Zirve: 6–8. Hafta</span>
            </div>

            <div class="uyku-bar-liste">
              {AGLAMA_EGRISI.map((e) => {
                const yuzde = Math.round((e.saatOrta / 3.8) * 100);
                return (
                  <div
                    key={e.donem}
                    class="mini-kart"
                    style={{ background: 'var(--yuz)', gap: '6px' }}
                  >
                    <div class="uyku-bar-ust">
                      <strong>{e.donem}</strong>
                      <span class="rakam" style={{ color: 'var(--sicak)' }}>
                        {e.gunlukSure}
                      </span>
                    </div>
                    <div class="uyku-bar-iz">
                      <div
                        class="uyku-bar-dolgu"
                        style={{
                          width: `${yuzde}%`,
                          background:
                            e.saatOrta >= 3
                              ? 'var(--sicak)'
                              : 'linear-gradient(90deg, var(--ana) 0%, #6ea594 100%)',
                        }}
                      />
                    </div>
                    <p class="soluk" style={{ fontSize: '13px' }}>
                      {e.neAnlamaGelir}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* 3. ÖFKE & YAŞ KRİZLERİ REHBERİ (0–10 YAŞ + DR. DAN SIEGEL) */}
      {altBolum === 'kriz' && (
        <>
          <div class="filtre-satir" aria-label="Kriz dönemi seçimi">
            <span class="filtre-etiket">Dönem:</span>
            {YAS_KRIZLERI.map((k) => (
              <button
                key={k.id}
                type="button"
                class={`ay-btn ${k.id === seciliKriz.id ? 'aktif' : ''}`}
                onClick={() => setSeciliKrizId(k.id)}
              >
                {k.kisaAd}
              </button>
            ))}
          </div>

          <section class="kart" aria-live="polite">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet sicak">
                  <KalpIkon />
                </span>
                <h2>{seciliKriz.baslik}</h2>
              </div>
              <span class="rozet sicak">Gelişim Krizi</span>
            </div>

            <div class="mini-kart">
              <span class="metrik-etiket">Neden Olur?</span>
              <p style={{ fontSize: '14.5px' }}>{seciliKriz.nedenOlur}</p>
            </div>

            <div class="iki-sutun">
              <div>
                <h3 style={{ marginBottom: '8px' }}>Çocuk Bu Dönemde Ne Yapar?</h3>
                <MaddeListesi maddeler={seciliKriz.neYapar} ton="sicak" numarali={false} />
              </div>
              <div>
                <h3 style={{ marginBottom: '8px' }}>Doğru Tepki (Ne Demeli / Ne Yapmalı?)</h3>
                <MaddeListesi maddeler={seciliKriz.dogruTepki} ton="ana" />
              </div>
            </div>

            <div
              style={{
                background: 'var(--uyari-acik)',
                padding: '13px 15px',
                borderRadius: '14px',
                display: 'grid',
                gap: '6px',
              }}
            >
              <strong style={{ color: 'var(--uyari)', fontSize: '14px' }}>
                Krizi Büyüten Hatalar (Yapmayın!)
              </strong>
              <MaddeListesi maddeler={seciliKriz.yapmayin} ton="uyari" numarali={false} />
            </div>
          </section>

          <section class="kart kart-kum">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet">
                  <KontrolIkon />
                </span>
                <h3>Öfke Krizinde 3 Adım: “Önce Bağ Kur, Sonra Yönlendir”</h3>
              </div>
              <span class="rozet">Dr. Dan Siegel</span>
            </div>
            <div class="uc-sutun">
              {SIEGEL_BAG_KUR_ADIMLARI.map((s) => (
                <div key={s.adim} class="mini-kart" style={{ background: 'var(--yuz)' }}>
                  <strong style={{ color: 'var(--ana-yazi)' }}>{s.adim}</strong>
                  <p class="soluk" style={{ fontSize: '13.5px' }}>
                    {s.aciklama}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* 4. GAZ POZİSYONLARI & ILU MASAJ */}
      {altBolum === 'gaz' && (
        <>
          <section class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet">
                <KalpIkon />
              </span>
              <h2>Gaz Çıkarma Ne Anlama Gelir &amp; 3 Pozisyon</h2>
            </div>

            <div class="uc-sutun">
              {GAZ_NE_ANLAMA_GELIR.map((g) => (
                <div key={g.baslik} class="mini-kart">
                  <strong style={{ fontSize: '14.5px' }}>{g.baslik}</strong>
                  <p class="soluk" style={{ fontSize: '13px' }}>
                    {g.ozet}
                  </p>
                </div>
              ))}
            </div>

            <div class="uc-sutun">
              {GAZ_POZISYONLARI.map((poz) => (
                <article key={poz.id} class="mini-kart" style={{ gap: '10px', padding: '15px' }}>
                  <GazPozisyonCizim tip={poz.id} />
                  <div>
                    <strong style={{ fontSize: '15px', display: 'block' }}>{poz.ad}</strong>
                    <span class="soluk" style={{ fontSize: '12.5px' }}>
                      {poz.neZamanUygun}
                    </span>
                  </div>
                  <MaddeListesi maddeler={poz.adimlar} />
                </article>
              ))}
            </div>
          </section>

          <section class="kart kart-kum">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <YildizIkon />
              </span>
              <div>
                <h3>“I Love U” (ILU) Karın Masajı &amp; Bisiklet</h3>
                <p class="soluk" style={{ fontSize: '13.5px', marginTop: '2px' }}>
                  Beslenmeden en az 30 dk sonra, ılık ellerle saat yönünde nazikçe uygulayın.
                </p>
              </div>
            </div>
            <div class="iki-sutun">
              {ILU_MASAJ_ADIMLARI.map((adim) => (
                <div key={adim.harf} class="mini-kart" style={{ background: 'var(--yuz)' }}>
                  <span class="ilu-harf">{adim.harf}</span>
                  <strong>{adim.baslik}</strong>
                  <p class="soluk" style={{ fontSize: '13.5px' }}>
                    {adim.aciklama}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* 5. KOLİK & 5S */}
      {altBolum === 'kolik' && (
        <>
          <section class="kart kart-sicak">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <KalpIkon />
              </span>
              <h2>Kolik Nedir? (3’ler Kuralı)</h2>
            </div>
            <p>
              Sağlıklı ve iyi kilo alan bir bebekte genellikle akşam 18:00–23:00 saatlerinde
              başlayan, günde 3 saatten fazla, haftada 3 günden fazla ve 3 haftadan uzun süren
              açıklanamayan ağlama dönemidir. 6. haftada zirve yapar, 3–4. ayda kendiliğinden geçer.
            </p>
            <p
              style={{
                background: 'var(--sicak-acik)',
                padding: '10px 13px',
                borderRadius: '11px',
                fontSize: '13.5px',
              }}
            >
              <strong>Güvenli Mola Kuralı:</strong> Kendinizi çok bunalmış hissederseniz bebeği
              güvenli beşiğine sırt üstü yatırıp 5–10 dakika diğer odada nefes almak tamamen
              güvenlidir. Bebeği asla sarsmayın.
            </p>
          </section>

          <section class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet">
                <KontrolIkon />
              </span>
              <h3>Dr. Karp 5S Sakinleştirme Yöntemi</h3>
            </div>
            <MaddeListesi
              maddeler={BES_S_YONTEMI.map((item) => `${item.s}: ${item.detay}`)}
              ton="sicak"
            />
          </section>
        </>
      )}
    </div>
  );
}
