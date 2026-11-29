import { Link, useNavigate } from 'react-router-dom';
import "./Forgotpassword.css"


function Forgotpassword () {
    const navigate = useNavigate();
   return(
       <div className="Forgotpassword" id="Forgotpassword">


           <div className="leftColumn">
               <img id="BHLogo"src="/images/Logo1.png" alt="BH Logo"></img>
           </div>


              
           <div className="rightColumn">
               <div>
                   <h2>Reset Password</h2>
               </div>

                <form onSubmit={(e) => {e.preventDefault(); navigate("/Login");}}>
                    <div>
                        <div>
                            <p className="inpLabel"><label htmlFor="Email">Email Adress</label></p>
                            <input id="Email" type="email" className="inputBox" required/>
                        </div>


                        <div>
                            <p className="inpLabel"><label htmlFor="newPassword"> New Password</label></p>
                            <input id="newPassword" type="password" className="inputBox" required/>
                        </div>

                        <div>
                            <p className="inpLabel"><label htmlFor="repeatNewPassword"> Repeat New Password</label></p>
                            <input type="password" id="repeatNewPassword" className="inputBox" required/>
                        </div>
                    </div>


                    <div>
                        <button type="submit"> Reset Password </button>
                    </div>
               </form>
               


               <div id="links">
                   <div> Dont have an account
                   <Link to="/Signin"> Sign up </Link>
                   </div>


                   <div>
                   <Link to="/Login">Log in</Link>
                   </div>
               </div>


           </div>
          
       </div>
   );
}


export default Forgotpassword;



