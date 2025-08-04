import Paslauga from "./Paslauga";

const Paslaugos = () => {
  return (
    <section id="paslaugos">
      <h2>Mūsų paslaugos</h2>
      <div style={{ disolay: "flex", gap: "10px", justifyContent: "center" }}>
        <Paslauga
          pavadinimas="Programavimas"
          aprasymas="Frontend ir backend sprendimai"
        />
        <Paslauga pavadinimas="Dizainas" aprasymas="UI/UX maketavimas" />
        <Paslauga pavadinimas="Konsultacijos" aprasymas="Verslo analizė" />
      </div>
    </section>
  );
};

export default Paslaugos;
