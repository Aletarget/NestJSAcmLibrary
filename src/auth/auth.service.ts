import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersEntity } from './entities/Users.entities';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dtos/createUser.dto';
import { LoginUserDto } from './dtos/loginUser.dto';
import { isEmail } from 'class-validator';
import * as bcrypt from 'bcrypt'
import { SaltConstants } from './Enums/salt.Enums';


@Injectable()
export class AuthService {

    constructor(
        @InjectRepository(UsersEntity)
        private readonly userRepository: Repository<UsersEntity>
    ) { }

    async registerUser(createUserDto: CreateUserDto) {
        const userToCreate = this.userRepository.create({
            ...createUserDto,
            password: bcrypt.hashSync(createUserDto.password, SaltConstants.SALT10)
        })
        try {
            return await this.userRepository.save(userToCreate)
        } catch (error) {
            this.handlerErrors(error)
        }
    }


    async loginUser(loginUserDto: LoginUserDto) {
        const {email,password} = loginUserDto;
        const user = await this.findUser(email);

        if(bcrypt.compareSync(password, user!.password)){
            return `Access granted`
        }
        return `Access denied`

    }

    async findUser(term: string) {

        if (!isEmail(term)) {
            try {
                const user = await this.userRepository.findOneBy({ user_id: term })
                if (!user) {
                    throw new NotFoundException(`User with id: ${term} has been not found`)
                }
                return user
            } catch (error) {
                this.handlerErrors(error)
            }
        }
        try {
            const user = await this.userRepository.findOneBy({ email: term })
            if (!user) {
                throw new NotFoundException(`User with id: ${term} has been not found`)
            }
            return user
        } catch (error) {
            this.handlerErrors(error)
        }


    }

    private handlerErrors(error) {
        if (error.status === 400) {
            throw new BadRequestException(error.message)
        }
        throw new BadRequestException(error.message)
    }

}
