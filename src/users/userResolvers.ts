import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { User } from "../graphql/models/User";
//import { mockUSers } from "src/_mocks/mockUsers";
import { userSetting } from "../graphql/models/userSettings";
import { mockuserSettings } from "../_mocks/mockUserSettings";
import { CreateUserInput } from "../graphql/utils/createUserInput";
import { UsersService } from "./users.service";
import { userSettingsService } from "./userSettings.service";

export let incrementalID = 3
@Resolver(() => User)
export class userResolver {
    constructor (private userService: UsersService, private usersSettings: userSettingsService){}
    //resolvers handle the population of data and can fetch data from the db or other external apis
    //creating a method to get all the users
    @Query((returns) => User, { nullable: true })
    getUsersbyID(@Args('id', { type: () => Int }) id: number) {
        
        return this.userService.getUserByID(id)
    }
    //inside the query decorators you can decide what the query returns for this instance its an array of users
    @Query(() => [User])
    async getAllUsers() {
        return this.userService.getAllUsers()
    }

    @ResolveField(() => userSetting, { name: 'settings', nullable: true })
    //the parent decorator allows you to access the parent type, in this case I have specified the user model as the parent
    getUserSettings(@Parent() user: User) {
        return this.usersSettings.getUserSettings(user.id) 
    }

    @Mutation(returns => User)
    createUser(@Args('createUserData') createUserData: CreateUserInput){
        return this.userService.createUsers(createUserData)
    }
}