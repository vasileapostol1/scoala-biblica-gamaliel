import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md">
      <div className="border-t-2 border-yellow-500"></div>

      <div className="max-w-7xl mx-auto px-6 py-6">

        <nav className="flex items-center justify-between">

          <a href="#acasa" className="flex items-center gap-4">

            <Image
              src="/edited-photo (1) (1).png"
              alt="Logo"
              width={60}
              height={60}
              className="h-14 w-auto"
              priority
            />

            <div>

              <h1 className="text-white font-bold text-xl uppercase">
                ȘCOALA TEOLOGICĂ ROMANII
              </h1>

              <p className="text-yellow-500 text-4xl tracking-[6px] font-serif">
                GAMALIEL
              </p>

            </div>

          </a>

          <div className="hidden lg:flex items-center gap-8 text-xl">

            <a href="#acasa">Acasă</a>
            <a href="#program">Program</a>
            <a href="#cadru">Cadru Didactic</a>
            <a href="#despre">Despre</a>
            <a href="#contact">Contact</a>

          </div>

          <a
            href="#inscriere"
            className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold hover:bg-yellow-400"
          >
            ÎNSCRIE-TE
          </a>

        </nav>

      </div>

      <div className="border-b-2 border-yellow-500"></div>
    </header>
  );
}