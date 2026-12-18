import { neon } from "@neondatabase/serverless";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const banco = () => neon(process.env.RC_DATABASE_URL!);
export const hash = (v: string) => createHash("sha256").update(v).digest("hex");
export const igual = (a: string, b: string) =>
  timingSafeEqual(Buffer.from(hash(a)), Buffer.from(hash(b)));
export const codigo = () =>
  randomBytes(16).toString("hex").match(/.{4}/g)!.join("-");
export async function derivar(
  senha: string,
  sal = randomBytes(16).toString("hex"),
) {
  const chave = await new Promise<Buffer>((resolve, reject) =>
    scrypt(
      senha,
      sal,
      64,
      { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 },
      (err, val) => (err ? reject(err) : resolve(val)),
    ),
  );
  return sal + ":" + chave.toString("hex");
}
const nome = process.env.VERCEL ? "__Host-rc" : "rc-local";
export async function cookie(token: string) {
  (await cookies()).set(nome, token, {
    httpOnly: true,
    secure: !!process.env.VERCEL,
    sameSite: "strict",
    path: "/",
    maxAge: token ? 28800 : 0,
  });
}
export async function sessao() {
  const token = (await cookies()).get(nome)?.value;
  if (!token) return null;
  const id = hash(token);
  const [conta] =
    await banco()`select perfil from rc_acessos where sessao=${id} and vence>now() and senha is not null`;
  return conta ? { perfil: conta.perfil as "loja" | "editor", id } : null;
}
export function origem(req: Request) {
  const origemEsperada =
    (process.env.VERCEL ? "https:" : new URL(req.url).protocol) +
    "//" +
    req.headers.get("host");
  return (
    req.headers.get("origin") === origemEsperada &&
    req.headers.get("content-type")?.split(";")[0] === "application/json"
  );
}
