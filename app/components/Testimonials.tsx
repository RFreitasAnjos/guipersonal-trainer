const testimonials = [
  {
    name: "Carlos Silva",
    result: "-12kg em 5 meses",
    text: "Nunca imaginei que conseguiria essa transformação. O acompanhamento foi essencial."
  },
  {
    name: "Mariana Costa",
    result: "+6kg de massa magra",
    text: "Treinos estruturados e foco total. Resultado real!"
  },
  {
    name: "Rafael Mendes",
    result: "Definição corporal em 3 meses",
    text: "Mudou minha autoestima completamente."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-zinc-900">
      <div className="max-w-6xl mx-auto text-center">

        <h3 className="text-3xl md:text-4xl font-bold mb-16">
          Resultados Reais
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div key={index}
              className="bg-zinc-950 border border-zinc-800 p-8 rounded-2xl hover:border-green-500 transition">

              <h4 className="font-semibold text-lg">{item.name}</h4>
              <p className="text-green-500 text-sm mt-2">{item.result}</p>

              <p className="text-zinc-400 mt-4 text-sm">
                "{item.text}"
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}