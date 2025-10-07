import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { DataSource } from 'typeorm';
import gql from 'graphql-tag'
import { print } from 'graphql';
import { createUserMutation, getAllUsersQueries, getUserByID } from '../src/utils/queries';


//console.log(print (createUserMutation));

describe('GraphQl Server', () => {
  let app: INestApplication<App>;
  //using before each means the the instance is initialized before each application and using befor all means it is initialized only once
  // beforeEach(async () => {
  //   const moduleFixture: TestingModule = await Test.createTestingModule({
  //     imports: [AppModule],
  //   }).compile();

  //   app = moduleFixture.createNestApplication();
  //   await app.init();
  // });
  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    //accessing the database
    const dataSource = app.get(DataSource)
    await dataSource.synchronize(true)
    await app.init();
  });

  //dropping the database after conducting the test
  afterAll(async () => {
    const dataSource = app.get(DataSource)
    if (dataSource) {
      console.log("Closing database connection & Application");
      await dataSource.dropDatabase()
      dataSource.destroy()
     
    }
    await app.close()
  })

  //writing tests to the graphql server, the first argument of the describe function is the name of the query or mutations
  describe('users', () => {
    it('should query getall users and return 0 users', () => {
      return request(app.getHttpServer())
        .post('/graphql')
        .send({ query: print (getAllUsersQueries) })//in the send query you replicate the format of the data that is sent through the graphql playground
        .expect((res) => {
          //console.log(res.body);
          //expect(res.body.data.getAllUsers).toEqual([])//you set what you expect the query to return 
          //alternative implementation
          // expect(res.body.data.getAllUsers).not.toHaveLength(0)//to avoid false positives
          expect(res.body.data.getAllUsers).toHaveLength(0)
        })
    })

    //creating a test for creating a new user
    it('it should create a new user using create user mutation', () => {
      return request(app.getHttpServer())
        .post('/graphql')
        .send({ query: print(createUserMutation) }).expect(200)
        .expect((res) => {//veryfing the data that is to be returned by the server. 
          expect(res.body.data.createUser).toEqual({
            id: 1,
            userName: 'Anson',
            displayName: 'Ans'
          })
        })
    })

    it('should query getall users and return 1 user', () => {
      return request(app.getHttpServer())
        .post('/graphql')
        .send({ query: '{getAllUsers { id userName displayName}}' })//in the send query you replicate the format of the data that is sent through the graphql playground
        .expect((res) => {
          //console.log(res.body);
          //expect(res.body.data.getAllUsers).toEqual([])//you set what you expect the query to return 
          //alternative implementation
          // expect(res.body.data.getAllUsers).not.toHaveLength(0)//to avoid false positives
          expect(res.body.data.getAllUsers).toHaveLength(1)
        })
    })

    // it('Should return one user based on the matching ID',()=>{
    //   return request(app.getHttpServer())
    //   .post('/graphql')
    //   .send({query: print(getUserByID)})
    //   .expect((res)=>{
    //     expect(res.body.data.getUserByID).toEqual({
    //       id:1,
    //       userName: 'Anson'
    //     })
    //   })
    // })
  })
});
