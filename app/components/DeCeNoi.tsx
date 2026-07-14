export default function DeCeNoi() {
  const beneficii = [
    {
      titlu: "Învățământ bazat pe Scriptură",
      descriere:
        "Toate cursurile sunt fundamentate pe Sfânta Scriptură și urmăresc o interpretare corectă a Cuvântului lui Dumnezeu.",
    },
    {
      titlu: "Program de studiu de 4 ani",
      descriere:
        "Un plan de învățământ bine structurat, care îmbină pregătirea teologică cu dezvoltarea practică a slujirii.",
    },
    {
      titlu: "Cadru didactic cu experiență",
      descriere:
        "Profesori, pastori și slujitori implicați activ în lucrarea bisericii și dedicați formării viitorilor slujitori.",
    },
    {
      titlu: "Pregătire pentru slujire",
      descriere:
        "Scopul școlii este formarea unor credincioși echipați pentru slujirea în biserică și în comunitate.",
    },
  ];

  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl md:text-5xl font-bold text-yellow-500">
          De ce să alegi Școala Teologică Romanii?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-center text-slate-300 text-lg">
          O pregătire teologică solidă, construită pe adevărul Scripturii și
          orientată spre formarea unei slujiri eficiente.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {beneficii.map((beneficiu) => (
            <div
              key={beneficiu.titlu}
              className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8 transition hover:border-yellow-500 hover:-translate-y-2"
            >
              <h3 className="text-2xl font-bold text-white">
                {beneficiu.titlu}
              </h3>

              <p className="mt-5 leading-7 text-slate-300">
                {beneficiu.descriere}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}