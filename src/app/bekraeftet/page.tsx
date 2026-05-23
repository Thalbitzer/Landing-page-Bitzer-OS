export default function ConfirmationPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-green-600 text-white px-6 py-16 text-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Bekræftet! Vi ses snart.</h1>
        <p className="text-green-100 text-lg max-w-xl mx-auto">
          Du modtager en bekræftelsesmail med alle detaljer. Tilføj mødet til din kalender nedenunder.
        </p>
      </section>

      {/* What happens next */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10">Hvad sker der nu?</h2>
          <div className="space-y-8">
            {[
              {
                step: '1',
                title: 'Inden mødet',
                body: 'Du modtager en bekræftelsesmail med mødelinket og en kort forberedelsescheckliste.',
              },
              {
                step: '2',
                title: 'På gennemgangen (20 min)',
                body: 'Vi gennemgår dit klinikpotentiale: geografi, konkurrenter i dit område, realistisk volumen og pris. Vi er ærlige om hvad du kan forvente.',
              },
              {
                step: '3',
                title: 'Efter mødet',
                body: 'Hvis det er et godt match, sender vi dig en skriftlig aftale. Ingen opstart. Ingen binding. Du kan starte inden for 5–7 arbejdsdage.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-5 items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center">
                  <span className="text-brand-700 font-bold">{item.step}</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-lg">{item.title}</p>
                  <p className="text-gray-600">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reassurance */}
      <section className="px-6 py-12">
        <div className="max-w-xl mx-auto bg-gray-50 rounded-2xl p-8">
          <h2 className="text-lg font-bold mb-5">Inden mødet — tre ting du bør vide</h2>
          <ul className="space-y-4">
            {[
              { title: 'Ingen salgspres.', body: 'Gennemgangen er informativ. Vi evaluerer hinanden.' },
              { title: 'Det er gratis.', body: '20 minutter af din tid. Ingen fakturaer for gennemgangen.' },
              { title: 'Du er allerede kvalificeret.', body: 'Vi inviterer kun klinikker der matcher vores kriterier — du er et af dem.' },
            ].map((item) => (
              <li key={item.title} className="flex gap-3 items-start">
                <span className="mt-1 flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <p className="text-gray-700 text-sm"><span className="font-semibold">{item.title}</span> {item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 pb-16 text-center">
        <p className="text-gray-500 text-sm">
          Spørgsmål inden mødet? Skriv til{' '}
          <a href="mailto:andreas@bitzersolutions.dk" className="text-brand-600 hover:underline">
            andreas@bitzersolutions.dk
          </a>
        </p>
      </section>

    </main>
  )
}
