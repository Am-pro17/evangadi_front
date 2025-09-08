import React from 'react'
import { Link } from 'react-router-dom'
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import logo from "../../assets/evangadi_footer_logo.png"
import classes from "../Footer/Footer.module.css"



function Footer() {
  return (
    <section className={classes.wrapper}>
        <div className={classes.container }>
            <div>
                    
                    <div><Link to={"#"}><img src={logo}/></Link> </div> 

                    <div className={classes.icon}>
                        <div><Link to={"#"}><FacebookRoundedIcon/></Link></div>
                        <div><Link to={"#"}><InstagramIcon/></Link></div>
                        <div><Link to={"#"}><LinkedInIcon/></Link></div>
                    </div>
                  
               
            </div>

            <div>
                <h2>Useful Link</h2>
                <div>
                    How it works
                </div>
                <div>
                    Terms of Service
                </div>
                <div>
                    Privacy policy
                </div>
            </div>

            <div>
                <h2>Contact Info</h2>
                <div>
                    Evangadi Networks
                </div>
                <div>
                    support@gmail.com
                </div>
                <div>
                    +1-202-386-2702
                </div>
            </div>
        </div>
    </section>
  )
}

export default Footer