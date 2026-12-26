import type { JSX } from 'preact';

interface Props {
  maddeler: readonly string[];
  ton?: 'ana' | 'sicak' | 'uyari';
  numarali?: boolean;
}

/**
 * Uzun paragraf maddelerini kolay taranabilir hale getirir:
 * İki nokta (:) içeren cümlelerde başlangıç kısmını koyu vurgular,
 * satırlar arasına hafif ayırıcı ve yumuşak numara/işaret ekler.
 */
export function MaddeListesi({ maddeler, ton = 'ana', numarali = true }: Props): JSX.Element {
  return (
    <ol class={`liste-kart ${ton === 'ana' ? '' : ton}`}>
      {maddeler.map((metin, idx) => {
        const ikiNokta = metin.indexOf(':');
        const baslikVar = ikiNokta > 2 && ikiNokta < 48;
        const baslik = baslikVar ? metin.slice(0, ikiNokta) : null;
        const kalan = baslikVar ? metin.slice(ikiNokta + 1).trim() : metin;

        return (
          <li key={metin}>
            <span class="madde-no rakam" aria-hidden="true">
              {numarali ? idx + 1 : '•'}
            </span>
            <div>
              {baslik ? (
                <>
                  <strong class="madde-baslik">{baslik}: </strong>
                  <span class="madde-metin">{kalan}</span>
                </>
              ) : (
                <span>{kalan}</span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
