import { IsEmail, IsString, IsStrongPassword, Length } from "class-validator";

export class CreateUserDto{
    
    @IsString()
    @Length(5)
    name: string;

    @IsEmail()
    email: string;

    @IsStrongPassword()
    @IsString()
    password: string;

}