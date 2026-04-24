import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dtos/registerUser.dto';
import { LoginUserDto } from './dtos/loginUser.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from './guards/user-role.guard';
import { RoleProtected } from './decorators/role-protected.decorator';
import { Roles } from './enums/roles.enum';
import { Auth } from './decorators/Auth.decorator';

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
      email: "pepito@email.com",
      id: "75d0c834-60fc-40d4-9644-a770771c3437",
      role: "user"
    }
    console.log(request)
  }

  @Get('private2')
  @RoleProtected(Roles.ADMIN, Roles.SUPERUSER)
  @UseGuards(AuthGuard('jwt'), UserRoleGuard)
  testingPrivateRoute2(
    @Req() request
  ){
    console.log(request);
  }

  @Get('private3')
  @Auth(Roles.ADMIN, Roles.SUPERUSER)
  testingPrivateRoute3(
    @Req() request
  ){
    console.log(request);
  }


}
