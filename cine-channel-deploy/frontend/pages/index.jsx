import Header from "../components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black antialiased">
      <Header />
      <main className="relative">
        <section className="relative h-[70vh] flex items-center">
          <div className="absolute inset-0">
            <img src="/images/hero_poster.jpg" alt="hero" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/90"></div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-6 flex items-center">
            <div className="w-full lg:w-2/3">
              <h1 className="text-5xl font-extrabold mb-4">CINE-CHANNEL</h1>
              <p className="text-lg text-gray-700 mb-6">
                La piattaforma per creator e gamer professionisti: carica i tuoi video in HD/4K, crea canali a pagamento e monetizza i tuoi contenuti.
              </p>
              <div className="flex gap-4">
                <a href="/auth/register" className="px-6 py-3 rounded-lg bg-black text-white font-medium">Inizia ora</a>
                <a href="/creator/dashboard" className="px-6 py-3 rounded-lg border border-gray-300">Area Creator</a>
              </div>
            </div>
            <div className="hidden lg:block lg:w-1/3 pl-8">
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img src="/images/hero_poster.jpg" alt="poster" className="w-full h-64 object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-semibold mb-4">Per Creatori</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">Carica illimitato</h3>
              <p className="text-sm text-gray-600">Carica film e video in HD/4K senza limiti per il tuo canale.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">Monetizza</h3>
              <p className="text-sm text-gray-600">Imposta prezzo di abbonamento mensile o annuale e guadagna.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">Statistiche</h3>
              <p className="text-sm text-gray-600">Vedi visualizzazioni, entrate e gestione abbonati.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
