import { CanActivate, ExecutionContext, ForbiddenException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { META_ROLES } from '../decorators/role-protected.decorator';
import { UserEntity } from '../entities/users.entity';

@Injectable()
export class UserRoleGuard implements CanActivate {

  constructor(
    private readonly reflector: Reflector
  ){}


  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    const validRoles: string[] = this.reflector.get(META_ROLES, context.getHandler())

    if(!validRoles) return true;
    if(validRoles.length === 0) return true;

    const req = context.switchToHttp().getResponse();
    const user = req.user as UserEntity;
    console.log(req)
    if(!user)
      throw new InternalServerErrorException(`User not found (request)`);

    if(validRoles.includes(user.role)){
      return true
    }

    throw new ForbiddenException(`User ${user.email} need a valid role: ${validRoles}`)
  }
}
