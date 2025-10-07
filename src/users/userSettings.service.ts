import { HttpException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "../graphql/models/User";
import { userSetting } from "../graphql/models/userSettings";
import { createUserSettingInout } from "../graphql/utils/createUserSettingInput";
import { Repository } from "typeorm";


@Injectable()
export class userSettingsService {
    constructor(
        @InjectRepository(userSetting) private userSettingRespository: Repository<userSetting>,
        @InjectRepository(User) private usersRespository: Repository<User>
    ) { }

    getUserSettings(userId: number) {
        return this.userSettingRespository.findOneBy({ userId })
    }

   async createUserSettings(userInput: createUserSettingInout) {
        const findUser =  await this.usersRespository.findOneBy({id:userInput.userId})
        if(!findUser) throw new Error("User not found")
        let newSettings = await this.userSettingRespository.create(userInput)
        const savedSettings = await this.userSettingRespository.save(newSettings)
        findUser.settings = savedSettings
        await this.usersRespository.save(findUser)
        return savedSettings
    }
}