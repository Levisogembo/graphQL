import { HttpCode, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { log } from 'node:console';
import { User } from '../graphql/models/User';
import { CreateUserInput } from '../graphql/utils/createUserInput';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
    constructor (
        @InjectRepository(User) private usersRepository: Repository<User>
    ){}

    getAllUsers(){
        return this.usersRepository.find()
    }

    async createUsers(userData: CreateUserInput){
        let user = this.usersRepository.create(userData)
        let data = await this.usersRepository.save(user)
    
        return data
    }

    getUserByID(id:number){
        let userId = this.usersRepository.findOneBy({id})
        if(!userId){
            throw new HttpException('Sorry, user not found',HttpStatus.BAD_REQUEST)
        }
        return userId
        
    }
}
