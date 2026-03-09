export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">

      <section className="text-center space-y-6">

        <h1 className="text-5xl font-bold text-slate-900">
          Smart Healthcare Navigation
        </h1>

        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Astikan helps you navigate healthcare like Google Maps —
          find doctors, compare labs, plan surgeries, and manage
          medical expenses with confidence.
        </p>

        <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700">
          Start Diagnosis
        </button>

      </section>

    </main>
  );
}