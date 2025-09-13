# GraphQL Learning Project

A full-stack GraphQL application built for learning the fundamentals of GraphQL, featuring a Node.js/Express server with Apollo Server and a React client with Apollo Client.

## 🎯 Learning Objectives

This project demonstrates the following GraphQL concepts:

- **GraphQL Schema Definition**: Types, queries, and relationships
- **Resolvers**: Data fetching and business logic implementation
- **Apollo Server**: Setting up a GraphQL server with Express
- **Apollo Client**: Consuming GraphQL APIs in React applications
- **Query Execution**: Understanding how GraphQL queries are processed
- **Data Relationships**: Implementing nested queries and data relationships

## 🛠 Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Apollo Server** - GraphQL server implementation
- **GraphQL** - Query language and runtime
- **Axios** - HTTP client for API requests

### Frontend
- **React** - Frontend JavaScript library
- **Vite** - Build tool and development server
- **Apollo Client** - GraphQL client for React
- **CSS** - Styling

### External API
- **JSONPlaceholder** - Fake REST API for testing and prototyping

## 📁 Project Structure

```
GraphQL-Learn/
├── server/
│   ├── index.js          # Apollo Server setup and GraphQL schema
│   ├── package.json      # Server dependencies
│   └── package-lock.json
├── client/
│   ├── src/
│   │   ├── App.jsx       # Main React component with GraphQL query
│   │   ├── main.jsx      # React app entry point with Apollo Provider
│   │   ├── index.css     # Global styles
│   │   └── assets/       # Static assets
│   ├── public/           # Public assets
│   ├── package.json      # Client dependencies
│   ├── vite.config.js    # Vite configuration
│   └── eslint.config.js  # ESLint configuration
└── README.md             # This file
```

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- Basic knowledge of JavaScript, React, and REST APIs

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/RIVAL231/GraphQL-Learn.git
cd GraphQL-Learn
```

### 2. Install Dependencies

**Server dependencies:**
```bash
cd server
npm install
```

**Client dependencies:**
```bash
cd ../client
npm install
```

### 3. Start the Development Servers

**Start the GraphQL server (Terminal 1):**
```bash
cd server
node index.js
```
The server will start at `http://localhost:8000/graphql`

**Start the React client (Terminal 2):**
```bash
cd client
npm run dev
```
The client will start at `http://localhost:5173`

## 📊 GraphQL Schema

### Types

```graphql
type User {
  id: ID!
  name: String!
  username: String!
  email: String!
  phone: String!
}

type Todo {
  id: ID!
  title: String!
  compeleted: Boolean
  userId: ID!
  user: User
}
```

### Queries

```graphql
type Query {
  getTodo: [Todo]           # Get all todos with user information
  getAllUsers: [User]       # Get all users
  getUser(id: ID!): User    # Get a specific user by ID
}
```

## 🔍 Example Queries

### Get All Todos with User Information

```graphql
query GetTodoWithUser {
  getTodo {
    id
    title
    compeleted
    user {
      id
      name
      email
    }
  }
}
```

### Get All Users

```graphql
query GetAllUsers {
  getAllUsers {
    id
    name
    username
    email
    phone
  }
}
```

### Get Specific User

```graphql
query GetUser($id: ID!) {
  getUser(id: $id) {
    id
    name
    username
    email
    phone
  }
}
```

## 🧪 Testing the GraphQL API

1. Start the server
2. Visit `http://localhost:8000/graphql` in your browser
3. Use the GraphQL Playground to test queries
4. Try the example queries above

## 🖥 Client Application

The React client demonstrates:

- **Apollo Client Setup**: Configuration and provider setup
- **useQuery Hook**: Fetching data with GraphQL queries
- **Loading States**: Handling loading and error states
- **Data Display**: Rendering GraphQL query results
- **Nested Data**: Accessing related data through GraphQL relationships

## 🎨 Features Demonstrated

### Server-Side Features
- ✅ GraphQL schema definition
- ✅ Custom resolvers with external API integration
- ✅ Data relationship mapping (Todo → User)
- ✅ CORS configuration for cross-origin requests
- ✅ Express middleware integration

### Client-Side Features
- ✅ Apollo Client configuration
- ✅ GraphQL query execution
- ✅ Loading state management
- ✅ Data rendering in React components
- ✅ Development with Vite

## 🔧 Development Scripts

### Server
```bash
# No specific scripts defined - run directly
node index.js
```

### Client
```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📚 Learning Resources

To deepen your GraphQL knowledge, explore these topics:

1. **GraphQL Mutations** - Modifying data
2. **GraphQL Subscriptions** - Real-time updates
3. **Authentication & Authorization** - Securing GraphQL APIs
4. **GraphQL Error Handling** - Managing errors gracefully
5. **DataLoader** - Optimizing database queries
6. **GraphQL Federation** - Microservices architecture
7. **Testing GraphQL APIs** - Unit and integration testing

## 🚨 Troubleshooting

### Common Issues

**Server won't start:**
- Ensure port 8000 is not already in use
- Check that all dependencies are installed

**Client can't connect to server:**
- Verify the server is running at `http://localhost:8000`
- Check CORS configuration if making requests from different ports

**GraphQL queries fail:**
- Ensure JSONPlaceholder API is accessible
- Check network connectivity
- Verify GraphQL query syntax

## 🎯 Next Steps

Consider implementing these features to enhance your learning:

1. **Add Mutations** - Create, update, and delete operations
2. **Implement Subscriptions** - Real-time data updates
3. **Add Authentication** - User login and protected routes
4. **Error Handling** - Better error management and user feedback
5. **Pagination** - Handle large datasets efficiently
6. **Caching** - Optimize data fetching with Apollo Client cache
7. **Testing** - Add unit and integration tests
8. **TypeScript** - Add type safety to the application

## 📝 Notes

- This project uses JSONPlaceholder as a data source for learning purposes
- The schema includes a intentional typo (`compeleted` instead of `completed`) in the original learning code
- The server runs on port 8000 and the client on port 5173 by default

## 🤝 Contributing

This is a learning project, but feel free to:
- Report issues or bugs
- Suggest improvements
- Add new features for learning purposes
- Share your learning experience

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Learning! 🚀**

Remember: The best way to learn GraphQL is by building and experimenting. Try modifying the schema, adding new queries, or enhancing the client application to solidify your understanding.