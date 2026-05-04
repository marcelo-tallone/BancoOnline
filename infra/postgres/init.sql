-- Tallone Bank — schema inicial
-- Fase 1: tabla clientes (CRUD básico)
-- Preparado desde ya para Fase 4: usuarios + sesiones

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =========================================================
-- Clientes — entidad de negocio principal
-- =========================================================
CREATE TABLE IF NOT EXISTS clientes (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dni             VARCHAR(20)  NOT NULL UNIQUE,
    nombre          VARCHAR(100) NOT NULL,
    apellido        VARCHAR(100) NOT NULL,
    email           VARCHAR(255) NOT NULL UNIQUE,
    telefono        VARCHAR(30),
    fecha_nacimiento DATE,
    activo          BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_clientes_email ON clientes(email);
CREATE INDEX IF NOT EXISTS idx_clientes_dni   ON clientes(dni);

-- =========================================================
-- Usuarios — credenciales de acceso (Fase 4)
-- Un usuario puede estar o no asociado a un cliente.
-- =========================================================
CREATE TABLE IF NOT EXISTS usuarios (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cliente_id      UUID REFERENCES clientes(id) ON DELETE SET NULL,
    username        VARCHAR(60)  NOT NULL UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    rol             VARCHAR(20)  NOT NULL DEFAULT 'cliente'
                    CHECK (rol IN ('cliente','admin','operador')),
    activo          BOOLEAN      NOT NULL DEFAULT TRUE,
    ultimo_login    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_usuarios_cliente ON usuarios(cliente_id);

-- =========================================================
-- Sesiones — refresh tokens persistidos (Fase 4)
-- Los access tokens JWT son stateless. Acá vive el refresh
-- token para poder revocarlo.
-- =========================================================
CREATE TABLE IF NOT EXISTS sesiones (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id      UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    refresh_token_hash VARCHAR(255) NOT NULL,
    user_agent      TEXT,
    ip              INET,
    expires_at      TIMESTAMPTZ NOT NULL,
    revoked_at      TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sesiones_usuario ON sesiones(usuario_id);
CREATE INDEX IF NOT EXISTS idx_sesiones_expires ON sesiones(expires_at);

-- =========================================================
-- Trigger para mantener updated_at
-- =========================================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_clientes_updated_at
    BEFORE UPDATE ON clientes
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_usuarios_updated_at
    BEFORE UPDATE ON usuarios
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- =========================================================
-- FASE 2
-- =========================================================

-- =========================================================
-- Cuentas — productos bancarios de cada cliente
-- ON DELETE RESTRICT: no se puede borrar un cliente con cuentas.
-- =========================================================
CREATE TABLE IF NOT EXISTS cuentas (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cliente_id      UUID NOT NULL REFERENCES clientes(id) ON DELETE RESTRICT,
    numero_cuenta   VARCHAR(20) NOT NULL UNIQUE,
    tipo            VARCHAR(20) NOT NULL
                    CHECK (tipo IN ('caja_ahorro','cuenta_corriente')),
    moneda          CHAR(3)     NOT NULL DEFAULT 'ARS'
                    CHECK (moneda IN ('ARS','USD')),
    saldo           NUMERIC(18,2) NOT NULL DEFAULT 0.00,
    activo          BOOLEAN     NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT saldo_no_negativo_ca CHECK (
        tipo <> 'caja_ahorro' OR saldo >= 0
    )
);

CREATE INDEX IF NOT EXISTS idx_cuentas_cliente ON cuentas(cliente_id);
CREATE INDEX IF NOT EXISTS idx_cuentas_numero  ON cuentas(numero_cuenta);

CREATE TRIGGER trg_cuentas_updated_at
    BEFORE UPDATE ON cuentas
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- =========================================================
-- FASE 3
-- =========================================================

-- =====================================================
-- Movimientos — registra débitos y créditos por cuenta
-- Cada transferencia genera 2 movimientos (débito + crédito)
-- =====================================================
CREATE TABLE IF NOT EXISTS movimientos (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cuenta_id         UUID NOT NULL REFERENCES cuentas(id) ON DELETE RESTRICT,
    tipo              VARCHAR(20) NOT NULL
                      CHECK (tipo IN ('debito','credito')),
    monto             NUMERIC(18,2) NOT NULL CHECK (monto > 0),
    moneda            CHAR(3) NOT NULL DEFAULT 'ARS'
                      CHECK (moneda IN ('ARS','USD')),
    referencia_id     UUID,
    descripcion       TEXT,
    cuenta_contraparte VARCHAR(20),
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_movimientos_cuenta    ON movimientos(cuenta_id);
CREATE INDEX IF NOT EXISTS idx_movimientos_referencia ON movimientos(referencia_id);
CREATE INDEX IF NOT EXISTS idx_movimientos_created    ON movimientos(created_at);

-- =====================================================
-- audit_mq — registros de mensajes procesados por ACE
-- =====================================================
CREATE TABLE IF NOT EXISTS audit_mq (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payload     JSONB NOT NULL,
    origen      TEXT,
    recibido_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_audit_mq_recibido_en ON audit_mq(recibido_en);

-- =========================================================
-- FASE 4 — Usuarios seed para pruebas de autenticación
-- Contraseñas: mtallone → password123 / admin → admin456
-- =========================================================
INSERT INTO usuarios (username, password_hash, rol, cliente_id)
SELECT 'mtallone',
       '$2b$12$T21OnDawY7P6u5iO4fTRIuiULVFlm.u/Scsi.NFv5VloNL.8DGIwK',
       'cliente',
       (SELECT id FROM clientes WHERE dni = '20111222' LIMIT 1)
WHERE NOT EXISTS (SELECT 1 FROM usuarios WHERE username = 'mtallone');

INSERT INTO usuarios (username, password_hash, rol)
SELECT 'admin',
       '$2b$12$zVJU6VJ5i0DbOPZRqkCz..e2gKvO4aErFYYu7YI7UQmy0HZF6tr1a',
       'admin'
WHERE NOT EXISTS (SELECT 1 FROM usuarios WHERE username = 'admin');
