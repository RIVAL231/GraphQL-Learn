import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {gql} from "@apollo/client"
import { useQuery } from '@apollo/client/react'
// import './App.css'


const query = gql `
query GetTodoWithUser {  
getTodo {
  title,
  compeleted,
  user {
    name
  }

 
}
}
`


function App() {
  const {data,loading} = useQuery(query)
  
  const [count, setCount] = useState(0)
  console.log(data)
  if(loading) return <h1>Loading..</h1>
  
  return (
    <>
      <div>
       <table>
        <tbody>
          {data.getTodo.map((todo)=>(
            <tr key={todo.id}>
              <td>{todo?.title}</td>
              <td>{todo?.user?.name}</td>
            </tr>
          ))}
        </tbody>
       </table>
      </div>
    </>
  )
}

export default App
