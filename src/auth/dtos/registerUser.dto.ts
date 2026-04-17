import { IsEmail, IsString, IsStrongPassword, Length } from "class-validator";


export class RegisterUserDto{

    @IsEmail()
    @IsString()
    email: string;

    @IsStrongPassword()
    password: string;

}