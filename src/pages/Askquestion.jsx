import React,{useRef} from 'react'
import Header from './../Component/Header/Header';
import ArrowCircleRightRoundedIcon from '@mui/icons-material/ArrowCircleRightRounded';
import classes from "./Askquestion.module.css"
import { useNavigate } from 'react-router-dom';
import axios from "../axiosConfig.js"

function Askquestion() {
  const questionTitle = useRef()
  const questionDetail = useRef()
  const token = localStorage.getItem("token")

  const navigate = useNavigate()

      let submitfun =   async (e) => {
          e.preventDefault()
          try {
              const title = questionTitle.current.value
              const detail = questionDetail.current.value
              await axios.post("questions/askQuestion",{
                questionTitle:title,
                questionDetail:detail
              },{

                      headers: {
                                        Authorization: "Bearer "+token
                                      }
                  }
            )
            alert("Question posted successfully")
            navigate("/")
      
          } catch (error) {
            console.log(error)
            
          }

      

        }
  return (
    <section >
    <div className={classes.ask_wrapper}>
          <div className={classes.steps}>
            <h1>Steps to write a Good Question</h1>
            <div>
                  <ArrowCircleRightRoundedIcon/> <p>Summerize your problems in one-line-title</p>
                  <ArrowCircleRightRoundedIcon/> <p>Describe your problem in more detail</p>
                  <ArrowCircleRightRoundedIcon/> <p>Describe what you tried and what you expected to happen</p>
                  <ArrowCircleRightRoundedIcon/> <p>Review your Question and post it here</p>
            </div>
   
          </div>
      <form action="post" onSubmit={submitfun}>
           <div className={classes.feild}>
            
                <h1>Post your Question</h1>
                <input ref={questionTitle} type="text" placeholder="Question title"/>
                <input ref={questionDetail} type="text" placeholder="Question detail ..."/>
                <button type="submit">Post Answer</button>
            </div>
      </form>
         
    </div>
      

      

    </section>
  )
}

export default Askquestion