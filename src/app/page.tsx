export default function OptInPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section id="form" className="bg-brand-900 text-white px-6 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-brand-100 text-sm font-medium uppercase tracking-widest mb-4">
            Specifikt bygget til tandlægeklinikker i Danmark
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
            Vi fylder din kalender med nye patienter — du betaler kun for dem, der møder op.
          </h1>
          <p className="text-brand-100 text-lg md:text-xl mb-10">
            Ingen opstart. Ingen binding. Du betaler 400–800 kr. per patient der faktisk møder op.
          </p>

          {/* Tally form embed — replace tly-KBbdZ3wxZSEewGfcYSBDJIZtNvZSALRY with your actual Tally form ID */}
          <div className="bg-white rounded-2xl p-6 md:p-8 text-left shadow-xl">
            <h2 className="text-gray-900 text-xl font-bold mb-2">Book en gratis gennemgang</h2>
            <p className="text-gray-500 text-sm mb-6">20 minutter. Vi gennemgår dit potentiale og er ærlige, hvis det ikke er et godt match.</p>
            <iframe
              src="https://tally.so/embed/YOUR_TALLY_FORM_ID?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
              loading="lazy"
              width="100%"
              height="400"
              frameBorder={0}
              title="Book gratis gennemgang"
              className="w-full"
            />
            <p className="text-gray-400 text-xs mt-4 text-center">Ingen spam. Ingen binding. En 20-minutters snak om din klinik.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Sådan fungerer det</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-brand-700 font-bold text-lg">1</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Vi kører annoncerne</h3>
              <p className="text-gray-600 text-sm">Vi bygger og kører Meta-annoncer målrettet potentielle patienter i dit område.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-brand-700 font-bold text-lg">2</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">AI booker patienterne</h3>
              <p className="text-gray-600 text-sm">Vores AI kontakter nye leads inden for minutter og booker dem direkte ind i din kalender. Du gør ingenting.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-brand-700 font-bold text-lg">3</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Du betaler kun for fremmøde</h3>
              <p className="text-gray-600 text-sm">400–800 kr. per patient der møder op. Møder de ikke op — betaler du ingenting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Er din klinik et godt match?</h2>
          <ul className="space-y-4">
            {[
              'Du har mindst 2 ledige tider om ugen til nye patienter',
              'Du vil have en fuld kalender uden at bruge tid på markedsføring',
              'Du er klar til at teste et nyt system mod en fast pris per fremmøde',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Risk reversal */}
      <section className="px-6 py-16 bg-brand-900 text-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Ingen risiko. Seriøst.</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl mb-3">🚫</p>
              <h3 className="font-semibold text-lg mb-2">Ingen opstart</h3>
              <p className="text-brand-100 text-sm">Du betaler ikke et eneste krone for at komme i gang.</p>
            </div>
            <div>
              <p className="text-3xl mb-3">📅</p>
              <h3 className="font-semibold text-lg mb-2">Ingen binding</h3>
              <p className="text-brand-100 text-sm">Stop systemet til enhver tid. Ingen kontrakt. Ingen opsigelsesperiode.</p>
            </div>
            <div>
              <p className="text-3xl mb-3">✅</p>
              <h3 className="font-semibold text-lg mb-2">Kun betaling for resultater</h3>
              <p className="text-brand-100 text-sm">400–800 kr. per patient der faktisk møder op i din klinik.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Klar til at se om din klinik kvalificerer?</h2>
          <p className="text-gray-600 mb-2">Vi har plads til 5 klinikker i vores næste pilotbatch. Pilotprisen er 400 kr. per fremmødt patient.</p>
          <p className="text-gray-500 text-sm mb-8">20 minutter. Ingen salgspress. Vi er ærlige, hvis det ikke er et godt match.</p>
          <a
            href="#form"
            className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
          >
            Book din gratis gennemgang nu →
          </a>
        </div>
      </section>

    </main>
  )
}
