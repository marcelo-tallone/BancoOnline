#!/bin/bash

WORK_DIR="/home/aceuser/ace-server"

# Source ACE profile (ignoring "repetition disallowed")
source /opt/ibm/ace-11/server/bin/mqsiprofile 2>/dev/null || true

# Configurar credenciales MQ (mq:: prefix como en el ejemplo de IBM)
mqsisetdbparms -w "$WORK_DIR" -n mq::mqauth -u app -p banco 2>/dev/null || true
mqsisetdbparms -w "$WORK_DIR" -n odbc::BANCOONLINE_PG -u banco -p banco 2>/dev/null || true
echo "ACE credentials configured."

# Construir y desplegar BAR file
if [ ! -d "$WORK_DIR/run/SvcTransferencias" ] || [ -z "$(ls -A $WORK_DIR/run/SvcTransferencias 2>/dev/null)" ]; then
    echo "Building BAR file..."
    mqsipackagebar -w /tmp -a /tmp/SvcTransferencias.bar -k SvcTransferencias 2>&1 || true
    if [ -f /tmp/SvcTransferencias.bar ]; then
        echo "Deploying BAR file..."
        mqsibar -c -w "$WORK_DIR" -a /tmp/SvcTransferencias.bar 2>&1 || true
    else
        echo "BAR build failed, copying files directly..."
        mkdir -p "$WORK_DIR/run/SvcTransferencias"
        cp /tmp/SvcTransferencias/* "$WORK_DIR/run/SvcTransferencias/"
    fi
fi

# Arrancar Integration Server
exec IntegrationServer \
    --work-dir "$WORK_DIR" \
    --name "$ACE_SERVER_NAME" \
    --admin-rest-api 7600 \
    --http-port-number 7800 \
    --console-log
