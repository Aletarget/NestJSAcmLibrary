import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dtos/registerUser.dto';
import { LoginUserDto } from './dtos/loginUser.dto';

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

}
