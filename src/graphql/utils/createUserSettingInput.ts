import { Field, InputType, Int } from "@nestjs/graphql";


@InputType()
export class createUserSettingInout{
    @Field((type)=> Int)
    userId: number

    @Field({defaultValue:false,nullable:true})
    receiveNotification: boolean

    @Field({defaultValue:false,nullable:true})
    receiveEmails: boolean  
}