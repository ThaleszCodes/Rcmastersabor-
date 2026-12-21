import { useEffect } from "react";

// O conteúdo permanece visível mesmo sem JS ou IntersectionObserver.
export function useEntradas(visita: number, destaque?: string) {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const preferencia = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-entrou", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px 200px 0px" },
    );
    function observar() {
      observer.disconnect();
      if (preferencia.matches) return;
      document
        .querySelectorAll("main section h2, [data-entrada], .rodape-rc")
        .forEach((el) => {
          if (!el.hasAttribute("data-entrou")) observer.observe(el);
        });
    }
    observar();
    preferencia.addEventListener("change", observar);
    return () => {
      observer.disconnect();
      preferencia.removeEventListener("change", observar);
    };
  }, [visita, destaque]);
}
