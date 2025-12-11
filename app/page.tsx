export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="h-screen w-full flex flex-col items-center justify-center text-center px-6 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4')" }}>
        <h1 className="text-5xl md:text-7xl font-bold drop-shadow-xl">FEMAU 2026</h1>
        <p className="mt-4 text-xl md:text-2xl max-w-2xl">
          Festival de Música Autoral de Uberaba — Inscrições Abertas
        </p>
        <a href="#inscricoes"
          className="mt-8 bg-yellow-400 text-black font-bold px-8 py-4 rounded-full hover:bg-yellow-300 transition-all shadow-lg">
          INSCREVA-SE AGORA
        </a>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-4-― font-bold mb-6">Sobre o FEMAU</h2>
        <p className="text-lg leading-relaxed">
          O FEMAU — Festival de Música Autoral de Uberaba — é um dos maiores encontros de compositores
          e artistas independentes do Triângulo Mineiro. O festival promove talentos de todo o Brasil,
          com premiação, shows ao vivo e participação de jurados renomados.
        </p>
      </section>

      {/* Inscrições */}
      <section id="inscricoes" className="py-20 px-6 bg-zinc-900">
        <h2 className="text-4xl font-bold mb-6 text-center">Inscrições</h2>
        <p className="text-lg text-center max-w-2xl mx-auto mb-10">
          Inscrições de <strong>1º de abril de 2026</strong> até <strong>1º de julho de 2026</strong>.
          Cada artista deve enviar sua música original conforme o regulamento oficial.
        </p>

        <div className="flex justify-center">
          <a href="#formulario" className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition-all shadow-lg">
            Preencher Inscrição
          </a>
        </div>
      </section>

      {/* Premiação */}
      <section id="premiacao" className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Premiação</h2>

        <ul className="space-y-4 text-lg">
          <li>🥇 1º Lugar — R$ 5.000 + Troféu + Show Especial</li>
          <li>🥈 2º Lugar — R$ 2.500 + Troféu</li>
          <li>🥉 3º Lugar — R$ 1.000 + Troféu</li>
        </ul>
      </section>

      {/* Regulamento */}
      <section id="regulamento" className="py-20 px-6 bg-zinc-900">
        <h2 className="text-4xl font-bold mb-6 text-center">Regulamento</h2>

        <p className="max-w-3xl mx-auto text-lg leading-relaxed text-justify">
          ➜ Os custos de viagem são de total responsabilidade dos participantes.<br />
          ➜ Atrasos em qualquer etapa resultam em eliminação automática.<br />
          ➜ O participante deve enviar música autoral própria.<br />
          ➜ A organização poderá desclassificar candidatos que não cumprirem as regras.<br />
          ➜ O festival ocorrerá em um sábado e domingo (datas a confirmar).<br />
          ➜ Jurados renomados avaliarão performance, composição e originalidade.
        </p>
      </section>

      {/* Formulário Simples */}
      <section id="formulario" className="py-20 px-6 max-w-xl mx-auto">
        <h2 className="text-4xl font-bold mb-6 text-center">Formulário de Inscrição</h2>

        <form className="flex flex-col space-y-4">
          <input type="text" placeholder="Nome Completo" className="p-4 rounded bg-zinc-800 border border-zinc-700" />
          <input type="email" placeholder="E-mail" className="p-4 rounded bg-zinc-800 border border-zinc-700" />
          <input type="text" placeholder="Cidade/Estado" className="p-4 rounded bg-zinc-800 border border-zinc-700" />
          <input type="url" placeholder="Link da Música (YouTube, Drive, etc.)" className="p-4 rounded bg-zinc-800 border border-zinc-700" />

          <button className="bg-yellow-400 text-black font-bold p-4 rounded hover:bg-yellow-300 transition-all shadow-lg">
            Enviar Inscrição
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-black text-center text-zinc-500 text-sm">
        FEMAU 2026 — Festival de Música Autoral de Uberaba • Todos os direitos reservados
      </footer>
    </main>
  );
}
