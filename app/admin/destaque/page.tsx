import Painel from "./Painel";
import { sessao } from "../../../data/acesso";
import { redirect } from "next/navigation";
import { Sair } from "../Acesso";
export const metadata = {
  title: "Destaque | RC Master Sabor",
  robots: { index: false, follow: false },
};
export default async function Page() {
  if (!(await sessao())) redirect("/admin");
  return (
    <>
      <Sair />
      <Painel />
    </>
  );
}
