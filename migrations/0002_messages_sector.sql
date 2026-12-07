-- Which sector page or choice the visitor came from (optional; empty when not chosen).
ALTER TABLE messages ADD COLUMN sector TEXT NOT NULL DEFAULT '';
