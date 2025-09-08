import React,{useRef} from 'react'
import axios from '../axiosConfig.js'
import {useNavigate, Link} from "react-router-dom"
import classes from "./Signup.module.css"
function Signup() {
 const usernameDom = useRef()
 const firstnameDom = useRef()
 const lastnameDom = useRef()
 const emailDom = useRef()
 const passwordDom = useRef()
 const navigate = useNavigate()

// console.log(usernameDom.current.value, firstnameDom.current.value, lastnameDom.current.value, emailDom.current.value, passwordDom.current.value,)
        console.log(usernameDom)
    



    async function handleSubmit (e){
        e.preventDefault()
        
    const uservalue = usernameDom.current?.value
    const firstvalue = firstnameDom.current?.value
    const lastvalue = lastnameDom.current?.value
    const emailvalue = emailDom.current?.value
    const passwordvalue = passwordDom.current?.value
    console.log(uservalue,firstvalue,lastvalue,emailvalue,passwordvalue) 

    if(
        !uservalue||
        !firstvalue||
        !lastvalue||
        !emailvalue||
        !passwordvalue){
            alert("please provide the info")
        }

        try {
            await axios.post("/users/register",{
                userName : uservalue,
                firstName:firstvalue,
                lastName:lastvalue,
                email:emailvalue,
                password:passwordvalue
            })
       
            alert("User sueccessfully registered")
            navigate("/login")
        } catch (error) {
            console.log(error)
        }
        // console.log(usernameDom)
    }
  return (
   <section className={classes.whole_wrapper}>
            <div className={classes.inside_wrapper}>

                <div className={classes.heading}>
                    <h2>Join the network</h2>
                        <p>Already have an account? <Link to={"/login"}>Sign in</Link></p>
                </div>
                <div className={classes.input}>
                      <form action="post" onSubmit={handleSubmit}>
                        <div>
                            <input ref={usernameDom} type="text" placeholder="User name"/>
                        </div>
                        

                        <div>
                            
                            <input ref={firstnameDom} type="text" placeholder="First name"/>          
                        
                        
                            <input ref={lastnameDom} type="text" placeholder="Last name" />
                        </div>

                        

                        <div>
                            
                            <input ref={emailDom} type="email" placeholder="Email" />
                        </div>
                        

                        <div>
                        
                            <input ref={passwordDom} type="password" placeholder="Password"/>
                        </div>
                        
                        <p>I agree to the <Link to={"#privacy policy"}>privacy policy</Link> and <Link to={"# "}>terms of service</Link></p>
                        <button type="submit">Register</button>
                      </form>
                </div>
              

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

export default Signup

