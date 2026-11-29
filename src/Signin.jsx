import {Link, useNavigate} from "react-router-dom";
import "./Signin.css"



function Signin () {
    const navigate = useNavigate();
   return(
       <div className="Signin" id="Signin">


           <div className="leftColumn">
               <img id="BHLogo"src="/images/Logo1.png" alt="BH Logo"></img>
           </div>


           <div className="rigthColumn">
               <div>
                   <h2>Sign Up</h2>
               </div>
               <div>

                    <form onSubmit={(e) => {e.preventDefault(); navigate("/");}}>
                            <div>
                                <div className="naming">
                                    <div id="firstNameContainer">
                                        <p className="inpLabel"><label htmlfor="firstName">Name</label></p>
                                        <input id="firstName" type="text" className="inputBox" required/>
                                    </div>


                                    <div id="lastNameContainer">
                                        <p className="inpLabel"><label htmlfor="lastName">Last Name</label></p>
                                        <input id="lastName" type="text" className="inputBox" required/>
                                    </div>
                                </div>
                            </div>


                            <div>
                                <p className="inpLabelC2"><label htmlfor="Email">Email Address</label></p>
                                <input id="Email"type="email" className="inputBox" required/>
                            </div>


                            <div>
                                <p className="inpLabelC2"><label htmlfor="password">Password</label></p>
                                <input id="password" type="password" className="inputBox" required/>
                            </div>


                            <div>
                                <p className="inpLabelC2"><label htmlfor="repeat-password">Repeat Password</label></p>
                                <input id="repeat-passwor" type="password" className="inputBox" required/>
                            </div>




                            <div>
                                <button type="button" className="googleButton" onClick={() => navigate("/")}>continue with google </button>
                            </div>


                            <div>
                                <button type="submit"> Sign Up </button>
                            </div>
                        </form>
                        


                    
                    <div id="linksDiv">
                        <div id="linkToSigUp"> Already Have and Account {""}
                            <Link to="/Login"> Log In </Link>
                        </div>
                        
                        <div>
                            <Link to="/Forgotpassword">forgot pasword</Link>
                        </div>
                    </div>


               </div>
           </div>
       </div>
   );
}


export default Signin;



