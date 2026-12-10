-- Sanitas Berichtenbeheer — migratie 002
-- Pas deze migratie pas toe nadat 001_berichten.sql volledig is geslaagd.

CREATE TABLE IF NOT EXISTS beheerders (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(254) NOT NULL,
  wachtwoord_hash VARCHAR(255) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  actief BOOLEAN NOT NULL DEFAULT TRUE,
  aangemaakt_utc DATETIME(3) NOT NULL,
  gewijzigd_utc DATETIME(3) NOT NULL,
  laatste_login_utc DATETIME(3) NULL,
  CONSTRAINT pk_beheerders PRIMARY KEY (id),
  CONSTRAINT uq_beheerders_email UNIQUE (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS beheer_sessies (
  token_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  beheerder_id BIGINT UNSIGNED NOT NULL,
  aangemaakt_utc DATETIME(3) NOT NULL,
  laatst_actief_utc DATETIME(3) NOT NULL,
  verloopt_utc DATETIME(3) NOT NULL,
  CONSTRAINT pk_beheer_sessies PRIMARY KEY (token_hash),
  CONSTRAINT fk_beheer_sessies_beheerder
    FOREIGN KEY (beheerder_id) REFERENCES beheerders (id)
    ON DELETE CASCADE,
  INDEX idx_beheer_sessies_beheerder (beheerder_id),
  INDEX idx_beheer_sessies_verloopt (verloopt_utc)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS login_pogingen (
  sleutel CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  aantal INT UNSIGNED NOT NULL,
  venster_start_utc DATETIME(3) NOT NULL,
  geblokkeerd_tot_utc DATETIME(3) NULL,
  bijgewerkt_utc DATETIME(3) NOT NULL,
  CONSTRAINT pk_login_pogingen PRIMARY KEY (sleutel),
  INDEX idx_login_pogingen_bijgewerkt (bijgewerkt_utc)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO schema_migraties (versie, toegepast_utc)
VALUES ('002_beheer', UTC_TIMESTAMP(3));
