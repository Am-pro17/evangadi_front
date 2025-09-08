import React,{useState, useEffect, useRef} from 'react'
import classes from "./AnswerPage.module.css"
import {useParams} from "react-router-dom"
import axios from "../axiosConfig.js"
import { useNavigate } from 'react-router-dom';
import ArrowCircleRightRoundedIcon from '@mui/icons-material/ArrowCircleRightRounded';
import user_icon from "../assets/icon_img.png"

function AnswerPage() {
  const [singlitem, setSinglitem] = useState()
  const {question_id} = useParams()
  const token = localStorage.getItem("token")
    const navigate = useNavigate()
  let answ = useRef()
 

async function post_it(e) {
 
  e.preventDefault()
  try {
      const answer = answ.current.value
      await axios.post(`/questions/postAnswer/${question_id}`,{
         answer:answer
      },{
          headers: {
                                        Authorization: "Bearer "+token
                                      }
      })
      alert("Answer posted successfully")
      navigate("/")

  } catch (error) {
    console.log(error)
  }
  
} 

async function showing_ans() {
  try {
    const response = await axios.get(`/questions/singleQuestion/${question_id}`,{
      
        headers:{
                  Authorization: "Bearer "+token
        }
      
    })


    setSinglitem(response.data)
    
  } catch (error) {
    console.log(error)
  }
}

  useEffect(() => {
    showing_ans()
  }, [])
  // console.log(singlitem)

  return (
    <section>
    <div>
      <h1>Question</h1>
      { singlitem ?(
        
        (singlitem.length == 0)?<h2>Be the first person to answer this question</h2>:(
             <div>
         <div>
          <h2 className={classes.headtwo}> <ArrowCircleRightRoundedIcon/>  {singlitem[0]?.title}</h2>
            <h4 className={classes.headfour}>{singlitem[0]?.description}</h4>
            <hr />
          {singlitem.map((data)=>{
       const {answer, userName} = data
        return (
          <div className={classes.contain}>
            <div className={classes.whole_wrapper}>
              <div className={classes.userIcon}><img src={user_icon} alt="user-icon" />
               <p>{userName}</p>
              </div>
              <p>{answer}</p>
            </div>
            <hr />
          </div>
        )

        })}</div>
       </div> 
        )
        
       
      

      ) : (
        <p>Loading...</p>
      )}
 
    </div>
   
      <div className={classes.post_ans}>
        <form action="post">
                <input ref={answ} type="text" placeholder="Your answer ..."/>
                <button onClick={post_it}>Post Answer</button>
              </form>
      </div> 
        
    </section>
  )
}

export default AnswerPage