import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { userSetting } from "../models/userSettings";
import { createUserSettingInout } from "../utils/createUserSettingInput";
//import { mockuserSettings } from "src/_mocks/mockUserSettings";
//import { userSettingsService } from "src/users/userSettings.service";
import { userSettingsService } from "../../users/userSettings.service";


@Resolver()
export class userSettingsResolvers {
    constructor(private userSettingsService: userSettingsService){}
    @Mutation(returns =>userSetting)
    async createUserSettings(@Args('createUserSettings') createUserSettingsData: createUserSettingInout){
        console.log(createUserSettingsData);
        let userSetting = await this.userSettingsService.createUserSettings(createUserSettingsData)
        return userSetting
    }
}