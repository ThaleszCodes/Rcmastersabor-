CREATE TABLE rc_acessos (
 perfil text PRIMARY KEY CHECK (perfil IN ('loja','editor')),
 senha text,
 reserva text NOT NULL UNIQUE,
 convite_ate timestamptz,
 sessao text UNIQUE,
 vence timestamptz,
 CHECK (senha IS NOT NULL OR (perfil='editor' AND convite_ate IS NOT NULL))
);
CREATE TABLE rc_limites (
 chave text PRIMARY KEY,
 ate timestamptz NOT NULL,
 tentativas int NOT NULL
);
