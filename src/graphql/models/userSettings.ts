import { Field, Int, ObjectType } from "@nestjs/graphql";
import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
@ObjectType()
export class userSetting {
    //in this case we are creating a user settings which is related to a specific user so there is a one to one relationship between user and settings
    @PrimaryColumn()
    @Field((type)=>Int)
    userId: number

    @Column()
    @Field({defaultValue:false})
    receiveNotification: boolean

    @Column()
    @Field({defaultValue:false})
    receiveEmails: boolean
}