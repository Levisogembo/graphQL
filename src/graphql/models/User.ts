import { Field, Int, ObjectType } from "@nestjs/graphql";
import { userSetting } from "./userSettings";
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'users'})
@ObjectType()
export class User{
    @PrimaryGeneratedColumn()
    @Field((type)=>Int)
    id: number

    @Column()
    @Field({nullable:true})
    userName:string

    @Column()
    @Field({nullable:true})
    displayName?:string

    @OneToOne(()=>userSetting)
    @JoinColumn()
    @Field({nullable:true})
    settings?: userSetting
}