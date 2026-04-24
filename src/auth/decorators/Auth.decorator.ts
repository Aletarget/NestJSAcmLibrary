import { applyDecorators, UseGuards } from "@nestjs/common";
import { Roles } from "../enums/roles.enum";
import { RoleProtected } from "./role-protected.decorator";
import { AuthGuard } from "@nestjs/passport";
import { UserRoleGuard } from "../guards/user-role.guard.ts.guard";

export function Auth(...roles: Roles[]){
    return applyDecorators(
        RoleProtected(...roles),
        UseGuards(AuthGuard('jwt'), UserRoleGuard)
    )
}