FROM ibmcom/ace-mqclient:latest

USER root

# Instalar driver ODBC para PostgreSQL
RUN rpm -ivh https://download.postgresql.org/pub/repos/yum/reporpms/EL-8-x86_64/pgdg-redhat-repo-latest.noarch.rpm 2>/dev/null || true && \
    microdnf install -y postgresql15-odbc unixODBC && \
    microdnf clean all

# Configuración ODBC (copiar a ambas ubicaciones: la de ACE profile y la estándar)
COPY docker/odbc.ini /opt/ibm/ace-11/server/ODBC/unixodbc/odbc.ini
COPY docker/odbcinst.ini /opt/ibm/ace-11/server/ODBC/unixodbc/odbcinst.ini
COPY docker/odbc.ini /opt/ibm/ace-11/ie02/etc/odbc.ini
COPY docker/odbcinst.ini /opt/ibm/ace-11/ie02/etc/odbcinst.ini

# server.conf.yaml
COPY docker/server.conf.yaml /home/aceuser/ace-server/server.conf.yaml

# Política MQ Endpoint en run/ (como en el ejemplo de IBM)
RUN mkdir -p /home/aceuser/ace-server/run/DefaultPolicies
COPY docker/policy.descriptor /home/aceuser/ace-server/run/DefaultPolicies/
COPY docker/Default.mqpolicy.xml /home/aceuser/ace-server/run/DefaultPolicies/Default.policyxml

# Script de inicialización y despliegue
COPY docker/initial-config.sh /home/aceuser/initial-config.sh
RUN chmod +x /home/aceuser/initial-config.sh

# Copiar flujo y ESQL para construir BAR en el entrypoint
RUN mkdir -p /tmp/SvcTransferencias/TransferenciaFlow
COPY TransferenciaFlow/TransferenciaFlow.msgflow /tmp/SvcTransferencias/TransferenciaFlow/
COPY TransferenciaFlow/TransferenciaFlow_Compute.esql /tmp/SvcTransferencias/TransferenciaFlow/
COPY .project /tmp/SvcTransferencias/

RUN chown -R aceuser:aceuser /home/aceuser/ace-server /tmp/SvcTransferencias

USER aceuser

ENV LICENSE=accept
ENV ACE_SERVER_NAME=SvcTransferencias
ENV ODBCINI=/opt/ibm/ace-11/server/ODBC/unixodbc/odbc.ini
ENV ODBCSYSINI=/opt/ibm/ace-11/server/ODBC/unixodbc

COPY docker/entrypoint.sh /home/aceuser/entrypoint.sh
USER root
RUN chmod +x /home/aceuser/entrypoint.sh
USER aceuser

ENTRYPOINT ["/home/aceuser/entrypoint.sh"]
