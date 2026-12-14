export default function Chef() {
  return (
    <section
      id="chef"
      className="cream flex flex-col-reverse md:flex-row items-center justify-center gap-8 pb-0!"
    >
      <img
        width="340"
        src="/chef.webp"
        alt="Chef da RC Master Sabor"
        loading="lazy"
      />
      <div className="max-w-md text-left">
        <small>A COZINHA DA RC</small>
        <h2>Por trás de cada sabor</h2>
        <p>
          Cada lanche e cada doce é preparado com carinho, cuidado e aquele
          gostinho especial de comida feita em casa.
        </p>
      </div>
    </section>
  );
}
