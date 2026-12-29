import { ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';

/** Closed by default: without @Public() or @LoggedIn(), only the user in ADMIN_USER_ID gets in. */
@Injectable()
export class AccessGuard extends AuthGuard('jwt') {
  constructor(private readonly reflector: Reflector) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const access = this.reflector.getAllAndOverride<string>('access', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (access === 'public') return true;
    await super.canActivate(context);
    if (access === 'user') return true;
    const { user } = context.switchToHttp().getRequest();
    if (process.env.ADMIN_USER_ID && String(user?.userId) === process.env.ADMIN_USER_ID) return true;
    throw new ForbiddenException('Only the admin can do this');
  }
}
