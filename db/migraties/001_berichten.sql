-- Sanitas Berichtenbeheer — migratie 001
-- Handmatig toepassen op een lege, afzonderlijke database na een back-up en versiecontrole.
-- Tijdsvelden bevatten UTC-waarden; de applicatie levert deze waarden expliciet aan.

CREATE TABLE IF NOT EXISTS schema_migraties (
  versie VARCHAR(100) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  toegepast_utc DATETIME(3) NOT NULL,
  CONSTRAINT pk_schema_migraties PRIMARY KEY (versie)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS berichten (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  titel VARCHAR(150) NOT NULL,
  inhoud JSON NOT NULL,
  link_url VARCHAR(2048) NULL,
  link_tekst VARCHAR(100) NULL,
  nieuw_tabblad BOOLEAN NOT NULL DEFAULT FALSE,
  status ENUM('concept', 'gepubliceerd', 'gedeactiveerd') NOT NULL DEFAULT 'concept',
  start_utc DATETIME(3) NULL,
  einde_utc DATETIME(3) NULL,
  aangemaakt_utc DATETIME(3) NOT NULL,
  gewijzigd_utc DATETIME(3) NOT NULL,
  CONSTRAINT pk_berichten PRIMARY KEY (id),
  CONSTRAINT chk_berichten_link CHECK (
    (link_url IS NULL AND link_tekst IS NULL AND nieuw_tabblad = 0)
    OR (link_url IS NOT NULL AND link_tekst IS NOT NULL)
  ),
  CONSTRAINT chk_berichten_publicatieperiode CHECK (
    einde_utc IS NULL OR start_utc IS NULL OR einde_utc > start_utc
  ),
  INDEX idx_berichten_publicatie (status, start_utc, einde_utc),
  INDEX idx_berichten_gewijzigd (gewijzigd_utc, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO schema_migraties (versie, toegepast_utc)
VALUES ('001_berichten', UTC_TIMESTAMP(3));
