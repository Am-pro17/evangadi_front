
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import {Routes, Route, useNavigate} from "react-router-dom"
import {useEffect, useState, createContext} from 'react'
import axios from "./axiosConfig.js"
import Askquestion from './pages/Askquestion';
import AnswerPage from './pages/AnswerPage';
import Layout from './Layout/Layout';
export const AppState = createContext()


function App() {
  const [user, setuser] = useState({})
  const token = localStorage.getItem("token")
  const navigate = useNavigate()
 async function check() {
      try {
      const { data }  = await axios.get("/users/check",{
        headers:{
          Authorization: "Bearer "+token
        }
      })
        // console.log(data)
       setuser(data)
      } catch (error) {
        console.log(error)
          navigate("/login")
      }
    }
    useEffect(() => {
      check()
    }, [token])
    
  return (
  
 <>
    <AppState.Provider value = {{user ,setuser}}>
      <Routes> 
       <Route path="/" element={<Layout/>}>
          <Route path="/ask-question" element={<Askquestion/>}/>
          <Route index element= {<Home/>}/>
          <Route path="/signup" element= {<Signup/>}/>
          <Route path="/login" element= {<Login/>}/>
          <Route path="/forgot_password" element={<><h1>i am sorry i can't do anything about it</h1></>}/>
          <Route path="/answer/:question_id" element={<AnswerPage/>}/>
       </Route>
      </Routes>
    </AppState.Provider>
 </>
  )
}

export default App
