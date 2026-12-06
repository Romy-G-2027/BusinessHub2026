import "./Home.css"
import { useNavigate } from 'react-router-dom';

function Home () {
  const navigate = useNavigate();
   return(
 <div className="Home" id="home">
     <div className="homePage-mainContainer">
      
           <div className="hero">
               <div className="hP-introContainer">
                   <h1 className="Title" id="BHTitle">Business Hub</h1>
                   <p className="slogan">Your Vision. Our Mission. Your Golden Ambition.</p>
                   <p>We help small businesses turn ideas into brilliant brands by supplying affordable design tools, business resources, and opportunities to connect wih potential investors. With our market place, learning hub and investors page we entrepreneurs are able to create professional marketing develop essential business skills, and explore opportunities for growth. </p>
                   <button onClick={() => navigate('/Signin')}>Get Started</button>
               </div>
              
               <div>
                   <img className="golden-street" src="/images/golden-street.png"></img>
               </div>
           </div>

         <div className="hP-aboutContainer">
             <div className="Title" id="aboutTitle"><h2>About:</h2></div>
             <div className="aboutInformation">

                    <div className="leftColumn">
                        <img className="cityView" src="/images/city-sky-view.png"/>
                    </div>


                    <div className="rightColumn">
                        <div className="aboutBox">
                            <p>We are business hub and our mission is to help starting business shine and maintain their budget. As surveys support small starting business struggle with their budget, managing clients and having their business in check. As we understand that struggle we are supporting these starting business with all the packages of marketing, services, connections with professional freelancers, and opportunities to get investments. Not only that but we will help you manage your budget and company through our courses and training so you successfully manage your company. Welcome to this business hub where you find everything to make your business bloom from logos, businesses cards, website and more to courses and investment opportunities all at one place with reasonable prices!</p>
                        </div>

                        <div className="percentagesContainer">
                            <div className="percentagesBox">
                                <h3> 60% </h3>
                                <span>
                                Struggling to Find New Customers Small businesses identify finding new customers as a major marketing challenge. Our affordable promotional flyers, social media templates, and marketing bundles help business owners create materials to promote their products and reach potential customers.
                                </span>
                            </div>
                        
                            <div className="percentagesBox">
                                <h3> 36% </h3>
                                <span>
                                    small and medium-sized businesses surveyed said cost was holding them back from investing in marketing channels in BrightLocal's 2025 SMB Marketing Report.
                                </span>
                            </div>

                            <div className="percentagesBox">
                                <h3> 70% </h3>
                                <span>
                                    A 2025 Fiverr survey of nearly 6,000 small businesses across 25 countries found that 70% spent fewer than five hours per week on marketing. Our ready-to-customize templates and branding kits can help owners create marketing materials more efficiently.
                                </span>
                            </div>

                        </div>

                    </div>

             </div>
         </div>


         <div className="WWOContainer">
                   <div className="Title" id="WWOTitle"><h2>What We Offer:</h2></div>
                    <div className="iconFlexbox">
                        <div className="iconinfo">

                            <div>
                                    <div><img src="/images/Group254.png" alt="marketing" className="miniIcons" /></div>
                                    <h4>Market Place</h4>
                                    <span>Give your business a professional look without the high cost of hiring a designer. Browse and customize affordable logos, social media templates, promotional flyers, digital menus, branding kits, and marketing bundles designed to help your business stand out.</span>
                            </div>

                            <div> 
                                    <div><img src="/images/Group253.png" alt="investment" className="miniIcons" /></div>
                                    <h4>Investments</h4>
                                    <span>Connect with potential investors and explore funding opportunities to help turn your business ideas into reality. Discover resources that help you understand business funding, prepare your pitch, and find opportunities to support your growth.</span>
                                </div>

                            <div>
                                    <div><img src="/images/Group252.png" alt="learning" className="miniIcons"/></div>
                                    <h4>Learning Hub</h4>
                                    <span>Build your business knowledge with practical guides, tutorials, and educational resources. Learn about branding, marketing, social media, and business management so you can make informed decisions and grow with confidence.</span>
                                </div>

                        </div>
                   </div>
           </div>

           <div className="testimonialsContainer">
                   <div className="Title" id="testimonialsTitle"><h2>Testimonials:</h2></div>
                    <div className="testimonialsFlexbox">
                        <div className="testimonialsinfo">

                            <div className="Hcard">
                                <div className="HblackSquare"/>
                                <div className="HwhiteSquare">
                                    <div><h4 className="HnameTag">Youssef K.</h4></div>
                                    <img className="Hstars" src="/images/stars.png" alt="" />
                                    <div><p className="Hdescription">“This platform made branding my small business so much easier. I found beautiful templates that fit my style without spending a fortune on a designer. It saved me both time and money!”</p> </div>
                                </div>
                                <img className="TprofPic" src="/images/YoussefK.png" alt="" />
                            </div>

                            <div className="Hcard"> 
                                <div className="HblackSquare"/>
                                <div className="HwhiteSquare">
                                    <div><h4 className="HnameTag"> Sofia Park</h4></div>
                                    <img className="Hstars" src="/images/stars.png" alt="" />
                                    <p className="Hdescription">“As someone starting a business for the first time, I needed guidance. The LearningHub resources helped me better understand marketing and how to present my business professionally. Everything is easy to navigate.”</p>
                                </div>
                                <img  className="TprofPic" src="/images/SofiaP.png" alt="" />
                            </div>

                            <div className="Hcard"> 
                                <div className="HblackSquare"/>
                                <div className="HwhiteSquare">
                                    <div><h4 className="HnameTag">Alex Hudson</h4></div>
                                    <img className="Hstars" src="/images/stars.png" alt="" />
                                    <p className="Hdescription">“I love having business resources in one place. Being able to explore funding information while finding affordable marketing materials makes the process of building my business feel much more manageable.”</p>
                                </div>
                                <img className="TprofPic" src="/images/AlexH.png" alt="" />
                            </div>

                        </div>
                   </div>
           </div>

     </div>
 </div>
);
}


export default Home;











