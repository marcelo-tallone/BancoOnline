import {
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { randomUUID, createHash } from 'crypto';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';

interface JwtPayload {
  sub: string;
  username: string;
  rol: string;
  clienteId: string | null;
  iss: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  private static readonly ACCESS_TTL = '15m';
  private static readonly REFRESH_TTL_DAYS = 7;

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async login(username: string, password: string, ip?: string, userAgent?: string) {
    const usuario = await this.prisma.usuario.findUnique({ where: { username } });

    if (!usuario || !usuario.activo) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const passwordOk = await bcrypt.compare(password, usuario.passwordHash);
    if (!passwordOk) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const accessToken = this.generateAccessToken(usuario);
    const refreshToken = randomUUID();
    const refreshHash = this.hashToken(refreshToken);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + AuthService.REFRESH_TTL_DAYS);

    await this.prisma.sesion.create({
      data: {
        usuarioId: usuario.id,
        refreshTokenHash: refreshHash,
        userAgent: userAgent ?? null,
        ip: ip ?? null,
        expiresAt,
      },
    });

    await this.prisma.usuario.update({
      where: { id: usuario.id },
      data: { ultimoLogin: new Date() },
    });

    this.logger.log(`Login exitoso: ${username} (${usuario.rol})`);

    return {
      accessToken,
      refreshToken,
      expiresIn: 900,
      tokenType: 'Bearer',
      user: {
        id: usuario.id,
        username: usuario.username,
        rol: usuario.rol,
        clienteId: usuario.clienteId,
      },
    };
  }

  async refresh(refreshToken: string) {
    const refreshHash = this.hashToken(refreshToken);

    const sesion = await this.prisma.sesion.findFirst({
      where: {
        refreshTokenHash: refreshHash,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      include: { usuario: true },
    });

    if (!sesion || !sesion.usuario.activo) {
      throw new UnauthorizedException('Refresh token inválido o expirado');
    }

    await this.prisma.sesion.update({
      where: { id: sesion.id },
      data: { revokedAt: new Date() },
    });

    const newRefreshToken = randomUUID();
    const newHash = this.hashToken(newRefreshToken);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + AuthService.REFRESH_TTL_DAYS);

    await this.prisma.sesion.create({
      data: {
        usuarioId: sesion.usuarioId,
        refreshTokenHash: newHash,
        userAgent: sesion.userAgent,
        ip: sesion.ip,
        expiresAt,
      },
    });

    const accessToken = this.generateAccessToken(sesion.usuario);

    return {
      accessToken,
      refreshToken: newRefreshToken,
      expiresIn: 900,
      tokenType: 'Bearer',
    };
  }

  async logout(refreshToken: string) {
    const refreshHash = this.hashToken(refreshToken);

    const sesion = await this.prisma.sesion.findFirst({
      where: { refreshTokenHash: refreshHash, revokedAt: null },
    });

    if (sesion) {
      await this.prisma.sesion.update({
        where: { id: sesion.id },
        data: { revokedAt: new Date() },
      });
    }

    return { message: 'Sesión cerrada' };
  }

  async me(userId: string) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        rol: true,
        clienteId: true,
        activo: true,
        ultimoLogin: true,
        createdAt: true,
      },
    });

    if (!usuario) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    return usuario;
  }

  verifyAccessToken(token: string): JwtPayload {
    try {
      return this.jwt.verify<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Token inválido o expirado');
    }
  }

  private generateAccessToken(usuario: {
    id: string;
    username: string;
    rol: string;
    clienteId: string | null;
  }): string {
    const payload: JwtPayload = {
      sub: usuario.id,
      username: usuario.username,
      rol: usuario.rol,
      clienteId: usuario.clienteId,
      iss: 'tallone-bank',
    };
    return this.jwt.sign(payload, { expiresIn: AuthService.ACCESS_TTL });
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}
