import { Module } from "@nestjs/common";
import { userResolver } from "./userResolvers";
import { UsersService } from "./users.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../graphql/models/User";
import { userSetting } from "../graphql/models/userSettings";
import { userSettingsService } from "./userSettings.service";
import { userSettingsResolvers } from "../graphql/resolvers/userSettingsResolver";

@Module({
    imports:[
        TypeOrmModule.forFeature([User,userSetting])
    ],
    providers: [userResolver, UsersService, userSettingsService, userSettingsResolvers ]
})
export class UsersModule{

}