export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-zinc-900">
      <div className="max-w-3xl mx-auto text-center">

        <h3 className="text-3xl md:text-4xl font-bold mb-8">
          Vamos começar sua transformação?
        </h3>

        <form className="mt-8 space-y-6">
          <input
            type="text"
            placeholder="Seu nome"
            className="w-full p-4 rounded-xl bg-zinc-950 border border-zinc-800 focus:outline-none focus:border-green-500"
          />

          <input
            type="email"
            placeholder="Seu e-mail"
            className="w-full p-4 rounded-xl bg-zinc-950 border border-zinc-800 focus:outline-none focus:border-green-500"
          />

          <textarea
            placeholder="Qual seu objetivo?"
            rows={4}
            className="w-full p-4 rounded-xl bg-zinc-950 border border-zinc-800 focus:outline-none focus:border-green-500"
          />

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-400 text-black font-semibold py-4 rounded-xl transition">
            Enviar Mensagem
          </button>
        </form>

      </div>
    </section>
  );
}