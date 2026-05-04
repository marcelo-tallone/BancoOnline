#!/bin/bash
WORK_DIR="/home/aceuser/ace-server"

source /opt/ibm/ace-11/server/bin/mqsiprofile

mqsisetdbparms -w "$WORK_DIR" -n mqauth -u app -p banco 2>/dev/null || true
mqsisetdbparms -w "$WORK_DIR" -n odbc::BANCOONLINE_PG -u banco -p banco 2>/dev/null || true

echo "ACE credentials configured."
