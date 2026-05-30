type ProcessStep = {
  id: number;
  icon: string;
  title: string;
  description: string;
};

export const Process = () => {
  const processSteps: ProcessStep[] = [
    {
      id: 1,
      icon: "🔍",
      title: "Entender",
      description:
        "Leio, pesquiso, converso e descubro o real problema antes de pensar em código.",
    },
    {
      id: 2,
      icon: "🧩",
      title: "Simplificar",
      description:
        "Divido em partes pequenas e atacáveis, criando um mapa claro da solução.",
    },
    {
      id: 3,
      icon: "⚡",
      title: "Prototipar",
      description:
        "Construo rápido, testo ideias e elimino suposições antes de polir.",
    },
    {
      id: 4,
      icon: "🔧",
      title: "Validar",
      description:
        "Ajusto o que não funciona, mantenho o que funciona e documento.",
    },
    {
      id: 5,
      icon: "🚀",
      title: "Entregar",
      description:
        "Publico, documento, monitoro e deixo a solução preparada para evolução futura.",
    },
  ];

  return (
    <section id="process" className="py-2">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-12 text-center relative font-display">
          Como desenvolvo soluções
        </h2>

        <div className="grid md:grid-cols-5 gap-8 cursor-default">
          {processSteps.map((step) => (
            <div
              key={step.id}
              className="
                relative p-6 rounded-xl bg-neutral-900 border border-neutral-800
                transition-all
                hover:border-neutral-700 hover:bg-neutral-900/70
                before:absolute before:-top-4 before:-left-2
                before:text-[90px] before:font-black before:text-neutral-800/20
                before:content-(--step)
              "
              style={{ ["--step" as string]: `"${step.id}"` }}
            >
              <span className="text-4xl mb-4 block">{step.icon}</span>
              <h3 className="text-xl font-semibold mb-2 font-display">
                {step.title}
              </h3>
              <p className="text-sm text-neutral-400 font-sans">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
