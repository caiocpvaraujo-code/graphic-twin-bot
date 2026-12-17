import { Aba } from "@/home/aba/Kit";
import { useWipe } from "@/home/Wipe";

const NotFound = () => {
  const go = useWipe();
  return (
    <Aba title="Página errada" sub={<p>Essa página não existe. A ideia que você procura deve estar na home.</p>}>
      <section className="px-5 md:px-12 pb-24 flex items-end gap-6">
        <img src="/img/boneco/rasteiro.webp" alt="" className="h-[140px] md:h-[190px] w-auto" />
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go("/", "Voltando");
          }}
          data-cursor="volta"
          className="mb-6 inline-flex items-center gap-2 px-5 py-3 font-medium"
          style={{ background: "var(--pen)", color: "var(--ink)" }}
        >
          voltar para a home
        </a>
      </section>
    </Aba>
  );
};

export default NotFound;
