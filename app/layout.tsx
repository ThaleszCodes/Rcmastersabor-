import "@fontsource-variable/nunito-sans";
import "./globals.css";
export const metadata = {
  title: "RC Master Sabor | Cardápio",
  description: "Lanches, salgados e doces da RC Master Sabor.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
