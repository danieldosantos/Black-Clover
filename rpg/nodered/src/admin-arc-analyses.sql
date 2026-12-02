-- Exclusivo do painel: nunca projetado para o estado ou para mensagens da campanha.
CREATE TABLE IF NOT EXISTS admin_arc_analyses(
 uid TEXT PRIMARY KEY REFERENCES characters(player_jid) ON DELETE CASCADE,
 basis TEXT NOT NULL,
 analysis JSONB NOT NULL,
 sources JSONB NOT NULL,
 provider TEXT NOT NULL,
 updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
