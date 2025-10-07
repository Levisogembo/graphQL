import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { TypeOrmModule } from '@nestjs/typeorm'
import { userSettingsResolvers } from './graphql/resolvers/userSettingsResolver';
import { User } from './graphql/models/User';
import { userSetting } from './graphql/models/userSettings';
import { UsersModule } from './users/users.Module';
import { UsersService } from './users/users.service';
import {ConfigModule, ConfigService} from '@nestjs/config'

@Module({
  imports: [
      ConfigModule.forRoot({
        isGlobal: true,
        envFilePath: process.env.NODE_ENV === 'TEST' ? '.env.test' : '.env'
      })
    ,GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: 'src/schema.gql',
      // sortSchema: true,
      // playground: true,
      buildSchemaOptions: {
        dateScalarMode: 'timestamp',
      },
      context: ({ request, reply }) => ({ request, reply }),
    }),
    TypeOrmModule.forRootAsync({
      imports:[ConfigModule],
      inject: [ConfigService],
      useFactory: async(configService:ConfigService) =>({
        type: 'mysql',
        host: configService.get<string>("DB_HOST"),
        port: configService.get<number>("DB_PORT"),
        username: configService.get<string>("DB_USER"),
        password: configService.get<string>("DB_PASSWORD"),
        database:  configService.get<string>("DB_DATABASE"),
        entities: [User,userSetting],
        synchronize: true,
        //logging:true
      })
    }  
    ),
    UsersModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
