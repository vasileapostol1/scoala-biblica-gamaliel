import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="acasa"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Fundal */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/aaron-burden--n_ZpsjsqHM-unsplash.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/75" />

      {/* Conținut */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">

        <Image
          src="/edited-photo (1) (1).png"
          alt="Logo"
          width={170}
          height={170}
          priority
          className="mb-8 h-auto w-32 md:w-40"
        />

        <p className="text-sm md:text-lg uppercase tracking-[10px] text-white font-semibold">
          BINE AȚI VENIT
        </p>

        <h1 className="mt-6 text-4xl md:text-6xl font-bold text-white uppercase leading-tight">
          ȘCOALA TEOLOGICĂ
        </h1>

        <h2 className="text-5xl md:text-7xl font-black text-yellow-500 uppercase leading-tight">
          ROMANII GAMALIEL
        </h2>

        <p className="mt-8 max-w-3xl text-lg md:text-xl leading-8 text-slate-200">
          Formarea predicatorilor romi pentru interpretarea corectă a
          Scripturii, dezvoltarea caracterului creștin și pregătirea pentru
          o slujire eficientă în biserică și în comunitate.
        </p>

        <div className="mt-12 flex flex-col gap-5 sm:flex-row">

          <a
            href="#program"
            className="rounded-lg bg-yellow-500 px-8 py-4 text-lg font-bold text-black transition hover:bg-yellow-400"
          >
            Programul de studiu
          </a>

          <a
            href="#despre"
            className="rounded-lg border-2 border-yellow-500 px-8 py-4 text-lg font-bold text-white transition hover:bg-yellow-500 hover:text-black"
          >
            Află mai multe
          </a>

        </div>

      </div>

      {/* Gradient jos */}
      <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}