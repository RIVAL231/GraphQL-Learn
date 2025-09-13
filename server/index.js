const express = require('express');
const {ApolloServer} = require("@apollo/server")
const {expressMiddleware} = require("@as-integrations/express5")
const bodyparse = require("body-parser")
const cors = require("cors");
const { default: axios } = require('axios');
// const { title } = require('process');

async function startServer(){
    const app = express();
    const server = new ApolloServer({
        typeDefs:`
        type User {
        id: ID!
        name: String!
        username: String!
        email:String!
        phone: String!
        }
        type Todo {
            id:ID!
            title: String!
            compeleted: Boolean
            userId: ID!
            user: User
        }
        type Query{
            getTodo: [Todo]
            getAllUsers: [User]
            getUser(id: ID!): User
        }
        `,
        resolvers:{
            Todo:{
                user: async (todo) => (await (axios.get(`https://jsonplaceholder.typicode.com/users/${todo.userId}`))).data
            },
            Query:{
                getTodo: async () => (await axios.get('https://jsonplaceholder.typicode.com/todos')).data, //here you do database operations
                getAllUsers: async () => (await axios.get('https://jsonplaceholder.typicode.com/users')).data,
                getUser: async (parent, {id}) => (await (axios.get(`https://jsonplaceholder.typicode.com/users/${id}`))).data
            },
           
        }
    })

    app.use(bodyparse.json())
    app.use(cors())

    await server.start()
 
    app.use("/graphql", expressMiddleware(server))

    app.listen(8000,() => console.log("server started at port 8000"))
}

startServer();