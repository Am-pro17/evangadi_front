import React, {useContext,useEffect,useState } from 'react'
import { AppState } from './../App';
import classes from "./Home.module.css"
import Header from './../Component/Header/Header';
import Footer from './../Component/Footer/Footer';
import axios from "../axiosConfig.js"
import { Link } from 'react-router-dom';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import AccountCircleTwoToneIcon from '@mui/icons-material/AccountCircleTwoTone';
import user_icon from "../assets/icon_img.png"
import { useNavigate } from 'react-router-dom';
function Home() {
  const [Question, setQuestion] = useState([])
  const {user} = useContext(AppState)
    const token = localStorage.getItem("token")
    const navigate = useNavigate()
   
  async function que() {
      try {
            const {data} = await axios.get("/questions/all-question",{
                            headers: {
                            Authorization: "Bearer "+token
                          }
      })

      setQuestion(data.info) 
      
      } catch (error) {
      console.log(error)
      }


 
  } 
 

  
  useEffect(() => {
    que()
  }, [])
  
  //  console.log(Array.isArray(Question))
 
  return (
    <section>
      
        <div className={classes.wrapper}>
        
        <div className={classes.header}>
          <Link to="/ask-question">Ask Question</Link>
          <h3>welcome: {user?(user.username):(<span>Loading ...</span>)}</h3>
        </div>

        <div className={classes.search}>
          <input type="text" placeholder="Search" />
        </div>

        <hr />

        <div className={classes.the_main}>
         {
          Question.map((data, index)=>(
            
              
              <div key={index}>
               <a href={`/answer/${data.questionId}`}>
                <div className={classes.wrapit}>
                    <div className={classes.user_Wrapper}>
                      {/* icon */}
                      <div className={classes.userIcon}><img src={user_icon} alt="user's icon image" /></div>
                      <div className={classes.userName}>{data.username}</div>
                    </div>

                    <div className={classes.title_wrap}>{data.title}</div>

                    <div className={classes.icon_arrow}><ArrowForwardIosRoundedIcon/></div>
                  </div>
               </a>
                
                <hr />
               
              </div>
          ))
         }
        </div>

      </div>
    </section>
   

  )
}

export default Home