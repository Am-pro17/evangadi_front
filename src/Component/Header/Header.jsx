import React,{useEffect} from 'react'
import classes from "./Header.module.css"
import { Link } from 'react-router-dom';
import logo from "../../assets/evangadi_logo.png"
import { useNavigate } from "react-router-dom";

function Header() {

   const navigate = useNavigate();

        const handleClick = () => {
  localStorage.removeItem("token");    
     alert("Logged out successfully");
       navigate("/login");
  };
  return (
        <section>
            <div className={classes.wrapper}>
                    <div className={classes.logo_container}>
                            <Link to={"/"}><img src={logo} alt="logo" /></Link>

                    </div>

                    <div className={classes.link_wrapper}>
                        <div>
                            <Link to={"/"}>Home</Link>
                        </div>
                        <div>
                            <Link to={"#"}>How it works</Link>
                        </div>
                        <div>
                            <Link to={"/login"}  onClick={handleClick}>Sign out</Link>
                        </div>
                    </div>

         </div>
    </section>
   
  )
}

export default Header