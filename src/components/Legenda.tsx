/** Jak czytać oznaczenia w tabelach. Definicje ogólne (norma i etykieta UE), bez twierdzeń o produkcie. */
export function Legenda() {
  return (
    <section aria-labelledby="legenda" className="scroll-mt-4 text-maly md:scroll-mt-36">
      <h2 id="legenda" className="scroll-mt-4 text-wiekszy font-semibold md:scroll-mt-36">
        Jak czytać oznaczenia
      </h2>
      <dl className="mt-3 gap-x-10 md:columns-2 [&>div]:mb-3 [&>div]:break-inside-avoid">
        <div>
          <dt className="font-semibold">315/80 R22.5</dt>
          <dd className="text-cichy">
            Szerokość opony 315&nbsp;mm, wysokość profilu 80&nbsp;% szerokości, budowa radialna (R), obręcz
            22,5&nbsp;cala.
          </dd>
        </div>
        <div>
          <dt className="font-semibold">156/150L (154/150M)</dt>
          <dd className="text-cichy">
            Indeks nośności dla koła pojedynczego i&nbsp;bliźniaczego oraz symbol prędkości:
            156&nbsp;=&nbsp;4000&nbsp;kg, 150&nbsp;=&nbsp;3350&nbsp;kg, L&nbsp;=&nbsp;do 120&nbsp;km/h. W&nbsp;nawiasie
            drugi dopuszczalny zestaw (M&nbsp;=&nbsp;do 130&nbsp;km/h).
          </dd>
        </div>
        <div>
          <dt className="font-semibold">PR</dt>
          <dd className="text-cichy">
            Ply rating: umowna liczba warstw, czyli wytrzymałość karkasu w&nbsp;danym rozmiarze.
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Opór toczenia, przyczepność na mokrym, hałas</dt>
          <dd className="text-cichy">
            Wartości z&nbsp;etykiety UE: klasy od A (najlepsza) do E oraz hałas zewnętrzny w&nbsp;decybelach. Kreska
            oznacza, że katalog nie podaje wartości.
          </dd>
        </div>
        <div>
          <dt className="font-semibold">M+S i&nbsp;3PMSF</dt>
          <dd className="text-cichy">
            M+S: opona do błota i&nbsp;śniegu. 3PMSF (płatek śniegu na tle góry): opona przeszła test przyczepności na
            śniegu.
          </dd>
        </div>
      </dl>
    </section>
  );
}
