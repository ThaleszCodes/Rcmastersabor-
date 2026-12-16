export default function Marca({ compacta = false }: { compacta?: boolean }) {
  return (
    <span className={compacta ? "marca-rc compacta" : "marca-rc"}>
      RC{!compacta && " Master Sabor"}
      <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none">
        <path fill="currentColor" d="M1 8Q35 -2 89 3Q108 5 92 6Q50 4 3 10Z" />
      </svg>
    </span>
  );
}
