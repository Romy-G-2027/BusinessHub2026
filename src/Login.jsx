import {Link, useNavigate} from 'react-router-dom';
import "./Login.css"


function Login () {
    const navigate = useNavigate();
  return(
      <div className="Login" id="Login">




          <div className="leftColumn">
              <img id="BHLogo"src="/images/Logo1.png" alt="BH Logo"></img>
          </div>




          <div className="rightColumn">
              <div>
                  <h2>Log In</h2>
              </div>




              <div>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        navigate("/")
                    }}>
                        <div>
                            <p className="inpLabel"><label htmlFor="Email">Email Adress</label></p>
                            <input type="email" className="inputBox" required/>
                        </div>

                        <div>
                            <p className="inpLabel"><label htmlFor="password">Password</label></p>
                            <input type="password" className="inputBox" required/>
                        </div>

                        <div>
                            <button type="button" className="googleButton" onClick={() => navigate("/")}> continue with google </button>
                        </div>

                        <div>
                            <button type="submit"> Log In </button>
                        </div>
                  </form>

                   <div id="linksDiv">
                        <div id="linkToSigUp"> Dont have an account.
                            <a href="https://businesshub2026-ffbk-2jb2xh9r--5173--e1edbc98.local-corp.webcontainer.io/Signin"> Sign Up </a>
                        </div>
                        
                        <div>
                            <a href="https://businesshub2026-ffbk-2jb2xh9r--5173--e1edbc98.local-corp.webcontainer.io/Forgotpassword">forgot pasword</a>
                        </div>
                   </div>


               </div>
           </div>
          
       </div>
   );
}


export default Login;

