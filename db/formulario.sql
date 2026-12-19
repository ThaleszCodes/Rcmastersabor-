CREATE TABLE rc_formulario (
 convite text PRIMARY KEY,
 validade timestamptz NOT NULL DEFAULT now()+interval '60 days',
 respostas jsonb,
 recebido timestamptz,
 CHECK ((respostas IS NULL) = (recebido IS NULL))
);
GRANT SELECT,UPDATE ON rc_formulario TO painel_rc;
