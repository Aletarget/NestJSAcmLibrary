import { Body, Controller, Get, Post, Req, SetMetadata, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dtos/registerUser.dto';
import { LoginUserDto } from './dtos/loginUser.dto';
import { Auth } from './decorators/Auth.decorator';
import { Roles } from './enums/roles.enum';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from './guards/user-role.guard.ts.guard';
import { RoleProtected } from './decorators/role-protected.decorator';
import { GetUser } from './decorators/get-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  registerUser(
    @Body() registerUserDto: RegisterUserDto
  ){
    return this.authService.registerUser(registerUserDto)
  }

  @Post('login')
  loginUser(
    @Body() loginUserDto: LoginUserDto
  ){
    return this.authService.loginUser(loginUserDto)
  }

  @Get('private')
  testingPrivateRoute(
    @Req() request
  ){
    request.user = {
      email: 'pepito@email.com',
      id: '75d0c834-60fc-40d4-9644-a770771c3437',
      roles: ["user","super_user","admin"]
    }
    console.log(request)
    return this.authService.verifyToken(request.headers.authorization?.split(' ')[1])
  }

  @Get('private2')
  @RoleProtected(Roles.ADMIN,Roles.SUPERUSER)
  @UseGuards(AuthGuard('jwt'), UserRoleGuard)
  private2(
    @Req() request: Express.Request
  ){
    return {user: request.user}
  }

  @Get('private3')
  @RoleProtected(Roles.ADMIN,Roles.SUPERUSER)
  @UseGuards(AuthGuard('jwt'), UserRoleGuard)
  private3(
    @Req() request: Express.Request,
    @GetUser('role') user
  ){
    return {user: user}
  }


}
