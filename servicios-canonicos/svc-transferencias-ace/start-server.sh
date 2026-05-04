#!/bin/bash
# Levanta un Integration Server independiente para SvcTransferencias.
# Uso: ./start-server.sh
#
# Prerequisitos:
#   1. Docker corriendo con docker compose up -d (MQ + Postgres)
#   2. ODBC configurado en ~/aceconfig/odbc/odbc.ini
#   3. ACE 12 Toolkit instalado

ACE_HOME="/Applications/IBM App Connect Enterprise.app/Contents/mqsi"
WORK_DIR="$HOME/aceservers/SvcTransferencias"

# MQ Client x86_64 (compatible con ACE 12 que corre bajo Rosetta)
export MQ_INSTALLATION_PATH="/opt/mqm"
# MQ 9.3 no soporta usernames >13 chars; esta var suprime el FFST
export AMQ_NOFFST_PROCESS_UID=1

# Source ACE environment
source "$ACE_HOME/server/bin/mqsiprofile" 2>/dev/null

# Forzar MQ libs en los paths que ACE usa (setmqenv falla por espacios en path de ACE)
export MQSI_LIBRARY_PATH="/opt/mqm/lib64:${MQSI_LIBRARY_PATH}"
export DYLD_LIBRARY_PATH="/opt/mqm/lib64:${DYLD_LIBRARY_PATH:-}"

# Crear work dir si no existe
if [ ! -d "$WORK_DIR" ]; then
    echo "Creando Integration Server en $WORK_DIR ..."
    mqsicreateworkdir "$WORK_DIR"
fi

# Copiar configuración
cp "$(dirname "$0")/config/server.conf.yaml" "$WORK_DIR/server.conf.yaml"

# Configurar ODBC
export ODBCINI="$HOME/aceconfig/odbc/odbc.ini"
export ODBCSYSINI="$HOME/aceconfig/odbc"

echo ""
echo "====================================="
echo " SvcTransferencias - Integration Server"
echo "====================================="
echo " MQ: localhost:1414 (QM1)"
echo " Postgres: localhost:5432 (bancoonline)"
echo " ODBC DSN: BANCOONLINE_PG"
echo " Admin: http://localhost:7600"
echo " HTTP:  http://localhost:7800"
echo "====================================="
echo ""
# Parar el contenedor de ACE Docker si está corriendo (libera puertos 7600/7800)
docker stop bancoonline-ace 2>/dev/null && echo "Parado contenedor bancoonline-ace (libera puertos 7600/7800)"

echo ""
echo "Para deployar la aplicación:"
echo "  1. Abrí el proyecto en ACE Toolkit"
echo "  2. Click derecho en SvcTransferencias → Deploy"
echo "  3. Seleccioná este Integration Server"
echo ""

# Arrancar el server
DYLD_PRINT_LIBRARIES=1 DYLD_LIBRARY_PATH="/opt/mqm/lib64:${MQSI_LIBRARY_PATH}" exec IntegrationServer --work-dir "$WORK_DIR" --name SvcTransferencias --admin-rest-api 7600 --http-port-number 7800 --console-log 2>&1 | tee /tmp/ace_dyld_trace.log
