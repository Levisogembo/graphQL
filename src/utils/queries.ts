import gql  from 'graphql-tag'

//creating queries in an easier way using libraries
export const createUserMutation = gql`
mutation {
  createUser(createUserData:{userName:"Anson",displayName:"Ans"}) 
  {
    id userName displayName
  }
}
` 

export const getAllUsersQueries = gql`
{
    getAllUsers { 
        id 
        userName 
        displayName
    }
}`

export const getUserByID =  gql`
{
    getUsersbyID (id:1) { 
        id 
        userName 
        displayName
    }
}`