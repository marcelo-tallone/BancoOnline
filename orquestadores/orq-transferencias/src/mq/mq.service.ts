import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import * as mq from 'ibmmq';

const MQC = mq.MQC;

export interface MqMessage {
  correlationId: string;
  payload: Record<string, unknown>;
}

@Injectable()
export class MqService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(MqService.name);
  private hConn: mq.MQQueueManager | null = null;

  private readonly config = {
    queueManager: process.env.MQ_QMGR_NAME ?? 'QM1',
    host: process.env.MQ_HOST ?? 'localhost',
    port: Number(process.env.MQ_PORT ?? 1414),
    channel: process.env.MQ_CHANNEL ?? 'DEV.APP.SVRCONN',
    user: process.env.MQ_USER ?? 'app',
    password: process.env.MQ_PASSWORD ?? 'banco',
  };

  async onModuleInit() {
    await this.connect();
  }

  async onModuleDestroy() {
    if (this.hConn) {
      try {
        await mq.DiscPromise(this.hConn);
      } catch (e) {
        this.logger.warn(`Error desconectando MQ: ${e}`);
      }
    }
  }

  private async connect(): Promise<void> {
    const cd = new mq.MQCD();
    cd.ConnectionName = `${this.config.host}(${this.config.port})`;
    cd.ChannelName = this.config.channel;

    const csp = new mq.MQCSP();
    csp.UserId = this.config.user;
    csp.Password = this.config.password;

    const cno = new mq.MQCNO();
    cno.ClientConn = cd;
    cno.SecurityParms = csp;

    this.hConn = await mq.ConnxPromise(this.config.queueManager, cno);
    this.logger.log(
      `Conectado a MQ ${this.config.queueManager} en ${this.config.host}:${this.config.port}`,
    );
  }

  async putMessage(queueName: string, msg: MqMessage): Promise<void> {
    if (!this.hConn) throw new Error('No conectado a MQ');

    const od = new mq.MQOD();
    od.ObjectName = queueName;
    od.ObjectType = MQC.MQOT_Q;

    const hObj = await mq.OpenPromise(this.hConn, od, MQC.MQOO_OUTPUT);

    try {
      const pmo = new mq.MQPMO();
      pmo.Options = MQC.MQPMO_NO_SYNCPOINT | MQC.MQPMO_NEW_MSG_ID;

      const md = new mq.MQMD();
      md.Format = MQC.MQFMT_STRING;
      md.CorrelId = this.stringToCorrelId(msg.correlationId);
      md.ReplyToQ = 'TRANSF.RESPONSE';
      md.MsgType = MQC.MQMT_REQUEST;

      const body = Buffer.from(JSON.stringify(msg.payload), 'utf8');

      await mq.PutPromise(hObj, md, pmo, body);
      this.logger.log(`Mensaje enviado a ${queueName} [correlId=${msg.correlationId}]`);
    } finally {
      await mq.ClosePromise(hObj, 0);
    }
  }

  async getMessage(
    queueName: string,
    correlationId: string,
    timeoutMs = 30000,
  ): Promise<Record<string, unknown>> {
    if (!this.hConn) throw new Error('No conectado a MQ');

    const od = new mq.MQOD();
    od.ObjectName = queueName;
    od.ObjectType = MQC.MQOT_Q;

    const hObj = await mq.OpenPromise(this.hConn, od, MQC.MQOO_INPUT_AS_Q_DEF);

    try {
      const md = new mq.MQMD();
      md.CorrelId = this.stringToCorrelId(correlationId);

      const gmo = new mq.MQGMO();
      gmo.Options =
        MQC.MQGMO_NO_SYNCPOINT |
        MQC.MQGMO_WAIT |
        MQC.MQGMO_CONVERT |
        MQC.MQGMO_FAIL_IF_QUIESCING;
      gmo.WaitInterval = timeoutMs;
      gmo.MatchOptions = (MQC as any).MQMO_MATCH_CORREL_ID;

      const buf = Buffer.alloc(64 * 1024);

      const dataLen: number = await new Promise((resolve, reject) => {
        mq.GetSync(hObj, md, gmo, buf, (err, len) => {
          if (err) reject(err);
          else resolve(len);
        });
      });

      const response = buf.subarray(0, dataLen).toString('utf8');
      this.logger.log(`Mensaje recibido de ${queueName} [correlId=${correlationId}]`);
      return JSON.parse(response);
    } finally {
      await mq.ClosePromise(hObj, 0);
    }
  }

  private stringToCorrelId(id: string): Buffer {
    const buf = Buffer.alloc(24);
    buf.write(id.replace(/-/g, '').substring(0, 48), 'hex');
    return buf;
  }
}
