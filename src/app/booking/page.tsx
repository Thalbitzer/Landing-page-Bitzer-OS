export default function BookingPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Header */}
      <section className="bg-brand-900 text-white px-6 py-12 text-center">
        <p className="text-brand-100 text-sm font-medium uppercase tracking-widest mb-3">Næste skridt</p>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
          Næsten der — vælg et tidspunkt der passer dig
        </h1>
        <p className="text-brand-100 text-lg max-w-xl mx-auto">
          En 20-minutters gennemgang. Vi kigger på din klinik og fortæller dig præcis hvad I kan forvente.
        </p>
      </section>

      {/* What happens on the call */}
      <section className="px-6 py-10 bg-gray-50 border-b border-gray-100">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-lg font-semibold text-gray-900 mb-6 text-center">Hvad sker der på gennemgangen?</h2>
          <div className="space-y-4">
            {[
              {
                title: 'Vi gennemgår dit potentiale',
                body: 'Baseret på din klinik og dit område estimerer vi realistisk hvor mange nye patienter vi kan levere.',
              },
              {
                title: 'Vi er ærlige om fit',
                body: 'Hvis vi ikke tror systemet er det rette for jer, siger vi det direkte. Ingen spildtid.',
              },
              {
                title: 'Du får en klar plan',
                body: 'Hvis det ser lovende ud, viser vi dig præcis hvad næste skridt ser ud.',
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 items-start">
                <span className="mt-1 flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-gray-900">{item.title}</p>
                  <p className="text-gray-600 text-sm">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendly embed — replace https://calendly.com/poulsen1747/gennemgang-af-klinik */}
      <section className="px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <iframe
            src="https://calendly.com/YOUR_CALENDLY_URL/gennemgang"
            width="100%"
            height="700"
            frameBorder={0}
            title="Book tidspunkt"
            className="w-full rounded-xl border border-gray-100 shadow-sm"
          />
          <p className="text-center text-gray-400 text-sm mt-4">
            Ingen salgspres. Hvis vi ikke tror vi kan levere resultater til din klinik, siger vi det.
          </p>
        </div>
      </section>

    </main>
  )
}
