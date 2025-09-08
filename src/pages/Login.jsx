import React,{useRef, useState} from 'react'
import axios from '../axiosConfig.js'
import {useNavigate, Link} from "react-router-dom"
import classes from "./Login.module.css"

function Login() {

const [error_message, setError_message] = useState("")

 const emailDom = useRef()
 const passwordDom = useRef()

 const navigate = useNavigate()

// console.log(usernameDom.current.value, firstnameDom.current.value, lastnameDom.current.value, emailDom.current.value, passwordDom.current.value,)
        // console.log(usernameDom)
    



    async function handleSubmit (e){
        e.preventDefault()
        
    
          const emailvalue = emailDom.current?.value
          const passwordvalue = passwordDom.current?.value
          // console.log(emailvalue,passwordvalue) 

          if(
              !emailvalue||
              !passwordvalue){
                return setError_message("Please provide all information")
              }

              try {
                const { data } = await axios.post("/users/login",{
                      email:emailvalue,
                      password:passwordvalue
                  })
            
                  alert("Logged in successfully ")
                  localStorage.setItem("token", data.token)
                  navigate("/")
                  console.log(data)
              } catch (error) {
                if(error.response.data.msg == "this user is not registered"){
                  alert("this user is not registered please register first")
                  return navigate("/signup")
                }else{
                  // alert(error?.response?.data?.msg)
                  setError_message(error?.response?.data?.msg)
                  console.log(error)
                  
                }
              }
              // console.log(usernameDom)
    }
  return (
    <section className={classes.log}>

        <div className={classes.input_wrapper}>
              <form action="post" onSubmit={handleSubmit}>

                  <div className={classes.heading}>

                    <h2>Login to your account</h2>
                    
                    <div>
                      <p>Don't have an account ?</p><Link to={"/signup"}> Create a new account</Link>
                    </div>
                    <p className={classes.error}>{error_message}</p>

                  </div>
      
                  <div className={classes.body}>
                      {/* <span>Email</span> */}
                      <input ref={emailDom} type="email" placeholder="Email address" />
                    
                      <input ref={passwordDom} type="password" placeholder="Password"/>
                      <Link to={"/forgot_password"}>Forgot password ?</Link>

                      <button type="submit">Log in</button> 
                </div>
                  

                  
              </form>
        </div>

        <div className={classes.detail}>
            <h3>About</h3>
            <h2>Evangadi Networks</h2>
            <div>
              <p>No matter what stage of life you are in, whether you're just starting <br /> elementary school or being promoted to CEO of fortune 500 <br /> company, you have much offer to those who are trying to follow ir <br /> your footsteps.</p>
              <p>wheater you are willing to share your knowledge or you are just <br /> looking to meet mentors of your own, please start by joining the <br />
              the network here.
              </p>
            </div>
            <button>HOW IT WORKS</button>
        </div>
    </section>
      
  )
}

export default Login