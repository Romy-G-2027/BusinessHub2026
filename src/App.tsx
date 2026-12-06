
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

import NavigationBar from './Navigation';
import Navigation2 from './Navigation2';

import Home from './Home';
import FooterNew from './FooterNew';
import Forgotpassword from './Forgotpassword';
import Signin from './Signin';
import Login from './Login';

import Marketplace from './Marketplace';
import MyCart from './MyCart';

import ServiceNumber1 from './ServiceN1';
import ServiceNumber2 from './ServiceN2';
import ServiceNumber3 from './ServiceN3';
import ServiceNumber4 from './ServiceN4';
import ServiceNumber5 from './ServiceN5';
import ServiceNumber6 from './ServiceN6';
import ServiceNumber7 from './ServiceN7';
import ServiceNumber8 from './ServiceN8';
import ServiceNumber9 from './ServiceN9';

import InvestmentsSearch from './Investments';
import InvestAgreement from './InvestAgreement';
import CompForm from './CompForm';
import InvestForm from './InvestForm';
import Payment from './Payment';
import Forms from './Forms';
import ContactUs from './ContactUs';

import Companyi1 from './Companyi1';
import Companyi2 from './Companyi2';
import Companyi3 from './Companyi3';
import Companyi4 from './Companyi4';
import Companyi5 from './Companyi5';
import Companyi6 from './Companyi6';
import Companyi7 from './Companyi7';
import Companyi8 from './Companyi8';
import Companyi9 from './Companyi9';

import ContactCompany from './ContactCompany';

import './App.css';

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

function AppContent() {

    const location = useLocation();

    // NOTIFICATION STATES

    const [showNotification, setShowNotification] = useState(false);
    const [showSecondNotification, setShowSecondNotification] = useState(false);
    const [showThirdNotification, setShowThirdNotification] = useState(false);
    const [showFourthNotification, setShowFourthNotification] = useState(false);


    // PAGES USING THE ORIGINAL NAVIGATION

    const firstNavPages = [
        "/",
        "/Login",
        "/Signin",
        "/Forgotpassword"
    ];

    // DISPLAY THE CORRECT NAVIGATION

    const useSecondNav = !firstNavPages.includes(location.pathname);


    // NOTIFICATION FUNCTIONS

    function handleAddToCart() {
        setShowNotification(true);
    }

    function handleSecondNotification() {
        setShowSecondNotification(true);
    }

    function handleThirdNotification() {
        setShowThirdNotification(true);
    }

    function handleFourthNotification() {
        setShowFourthNotification(true);
    }


    // NOTIFICATION TIMERS

    useEffect(() => {
        if (!showNotification) return;

        const timer = setTimeout(() => {
            setShowNotification(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [showNotification]);


    useEffect(() => {
        if (!showSecondNotification) return;

        const timer = setTimeout(() => {
            setShowSecondNotification(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [showSecondNotification]);


    useEffect(() => {
        if (!showThirdNotification) return;

        const timer = setTimeout(() => {
            setShowThirdNotification(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [showThirdNotification]);


    useEffect(() => {
        if (!showFourthNotification) return;

        const timer = setTimeout(() => {
            setShowFourthNotification(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [showFourthNotification]);


    return (
        <>

            {/* NAVIGATION */}

            {useSecondNav ? <Navigation2 /> : <NavigationBar />}


            {/* WEBSITE ROUTES */}

            <Routes>

                <Route path="/" element={<Home />} />

                <Route
                    path="/Marketplace"
                    element={<Marketplace onShowNotification={handleSecondNotification} />}
                />

                <Route path="/Investments" element={<InvestmentsSearch />} />

                <Route
                    path="/MyCart"
                    element={<MyCart onThirdNotification={handleThirdNotification} />}
                />


                {/* ACCOUNT PAGES */}

                <Route path="/Login" element={<Login />} />
                <Route path="/Signin" element={<Signin />} />
                <Route path="/Forgotpassword" element={<Forgotpassword />} />


                {/* SERVICES */}

                <Route path="/ServiceN1" element={<ServiceNumber1 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN2" element={<ServiceNumber2 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN3" element={<ServiceNumber3 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN4" element={<ServiceNumber4 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN5" element={<ServiceNumber5 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN6" element={<ServiceNumber6 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN7" element={<ServiceNumber7 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN8" element={<ServiceNumber8 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN9" element={<ServiceNumber9 onAddToCart={handleAddToCart} />} />


                {/* INVESTMENT PAGES */}

                <Route path="/InvestAgreement" element={<InvestAgreement />} />
                <Route path="/CompForm" element={<CompForm />} />
                <Route path="/InvestForm" element={<InvestForm />} />

                <Route
                    path="/Payment"
                    element={
                        <Payment
                            isOpen={true}
                            onThirdNotification={handleThirdNotification}
                            closePayment={() => {}}
                        />
                    }
                />


                {/* GENERAL PAGES */}

                <Route path="/Forms" element={<Forms />} />

                <Route
                    path="/ContactUs"
                    element={<ContactUs onFourthNotification={handleFourthNotification} />}
                />


                {/* COMPANY PAGES */}

                <Route path="/Companyi1" element={<Companyi1 />} />
                <Route path="/Companyi2" element={<Companyi2 />} />
                <Route path="/Companyi3" element={<Companyi3 />} />
                <Route path="/Companyi4" element={<Companyi4 />} />
                <Route path="/Companyi5" element={<Companyi5 />} />
                <Route path="/Companyi6" element={<Companyi6 />} />
                <Route path="/Companyi7" element={<Companyi7 />} />
                <Route path="/Companyi8" element={<Companyi8 />} />
                <Route path="/Companyi9" element={<Companyi9 />} />

                <Route path="/ContactCompany" element={<ContactCompany />} />

            </Routes>


            {/* NOTIFICATIONS */}

            {showNotification && (
                <div className="cartNotification">
                    <span>✓</span>
                    Your item is successfully added to cart!
                </div>
            )}

            {showSecondNotification && (
                <div className="secondNotification">
                    <span>✓</span>
                    Your item is successfully added to cart!
                </div>
            )}

            {showThirdNotification && (
                <div className="thirdNotification">
                    <span>✓</span>
                    Your third notification message goes here!
                </div>
            )}

            {showFourthNotification && (
                <div className="fourthNotification">
                    <span>✓</span>
                    Your message had been successfully received.
                    We will reply back within the next 48 hours.
                </div>
            )}


            {/* FOOTER */}

            <FooterNew />

        </>
    );
}

export default App;


/*import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

import NavigationBar from './Navigation';
import Home from './Home';
import FooterNew from './FooterNew';
import Forgotpassword from './Forgotpassword';
import Signin from './Signin';
import Login from './Login';
import Marketplace from './Marketplace';
import MyCart from './MyCart';
import ServiceNumber1 from './ServiceN1';
import ServiceNumber2 from './ServiceN2';
import ServiceNumber3 from './ServiceN3';
import ServiceNumber4 from './ServiceN4';
import ServiceNumber5 from './ServiceN5';
import ServiceNumber6 from './ServiceN6';
import ServiceNumber7 from './ServiceN7';
import ServiceNumber8 from './ServiceN8';
import ServiceNumber9 from './ServiceN9';

import InvestmentsSearch from './Investments';
import InvestAgreement from './InvestAgreement';
import CompForm from './CompForm';
import InvestForm from './InvestForm';
import Payment from './Payment';
import Forms from './Forms';
import ContactUs from './ContactUs';
import Companyi1 from './Companyi1';
import Companyi2 from './Companyi2';
import Companyi3 from './Companyi3';
import Companyi4 from './Companyi4';
import Companyi5 from './Companyi5';
import Companyi6 from './Companyi6';
import Companyi7 from './Companyi7';
import Companyi8 from './Companyi8';
import Companyi9 from './Companyi9';
import ContactCompany from './ContactCompany';
import InvestNow from './InvestNow';
import { useLocation } from 'react-router-dom';
import Navigation2 from './Navigation2';



import './App.css';

import { useState, useEffect } from "react";

function App() {
    const [showNotification, setShowNotification] = useState(false);
    const [showSecondNotification, setShowSecondNotification] = useState(false);
    const [showThirdNotification, setShowThirdNotification] = useState(false);
    const [isInvestPopupOpen, setIsInvestPopupOpen] = useState(true);
    const [showFourthNotification, setShowFourthNotification] = useState(false);

    function handleAddToCart() {
      setShowNotification(true);
  }

  function handleSecondNotification() {
    setShowSecondNotification(true);
}

function handleThirdNotification() {
    console.log("THIRD NOTIFICATION FUNCTION WORKS!");
    setShowThirdNotification(true);
}

function handleFourthNotification() {
    setShowFourthNotification(true);
}

    useEffect(() => {
        if (!showNotification) return;

        
        const timer = setTimeout(() => {
            setShowNotification(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [showNotification]);

    useEffect(() => {
        if (!showSecondNotification) return;
    
        const timer = setTimeout(() => {
            setShowSecondNotification(false);
        }, 3000);
    
        return () => clearTimeout(timer);
    }, [showSecondNotification]);

    useEffect(() => {
        if (!showThirdNotification) return;
    
        const timer = setTimeout(() => {
            setShowThirdNotification(false);
        }, 3000);
    
        return () => clearTimeout(timer);
    }, [showThirdNotification]);

    useEffect(() => {
        if (!showFourthNotification) return;
    
        const timer = setTimeout(() => {
            setShowFourthNotification(false);
        }, 3000);
    
        return () => clearTimeout(timer);
    }, [showFourthNotification]);

    return (
        <BrowserRouter>
            <NavigationBar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route
                    path="/Marketplace"
                    element={<Marketplace onShowNotification={handleSecondNotification} />}
                />
                <Route path="/Investments" element={<InvestmentsSearch />} />
                <Route
                    path="/MyCart"
                    element={<MyCart onThirdNotification={handleThirdNotification} />}
                />
                <Route path="/Login" element={<Login />} />
                <Route path="/Signin" element={<Signin />} />
                <Route path="/Forgotpassword" element={<Forgotpassword />} />

                <Route path="/ServiceN1" element={<ServiceNumber1 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN2" element={<ServiceNumber2 onAddToCart={handleAddToCart} />} />
                <Route path="/ServiceN3" element={<ServiceNumber3 onAddToCart={handleAddToCart}/>} />
                <Route path="/ServiceN4" element={<ServiceNumber4 onAddToCart={handleAddToCart}/>} />
                <Route path="/ServiceN5" element={<ServiceNumber5 onAddToCart={handleAddToCart}/>} />
                <Route path="/ServiceN6" element={<ServiceNumber6 onAddToCart={handleAddToCart}/>} />
                <Route path="/ServiceN7" element={<ServiceNumber7 onAddToCart={handleAddToCart}/>} />
                <Route path="/ServiceN8" element={<ServiceNumber8 onAddToCart={handleAddToCart}/>} />
                <Route path="/ServiceN9" element={<ServiceNumber9 onAddToCart={handleAddToCart}/>} />


                <Route path="/InvestAgreement" element={<InvestAgreement />} />
                <Route path="/CompForm" element={<CompForm />} />
                <Route path="/InvestForm" element={<InvestForm />} />
                <Route
                    path="/Payment"
                    element={<Payment
                        isOpen={true}
                        onThirdNotification={handleThirdNotification}
                        closePayment={() => {}}
                    />}
                />
                <Route path="/Forms" element={<Forms/>}/>
                <Route
                    path="/ContactUs"
                    element={<ContactUs onFourthNotification={handleFourthNotification} />}
                    />
                <Route path="/Companyi1" element={<Companyi1/>} />
                <Route path="/Companyi2" element={<Companyi2/>} />
                <Route path="/Companyi3" element={<Companyi3/>} />
                <Route path="/Companyi4" element={<Companyi4/>} />
                <Route path="/Companyi5" element={<Companyi5/>} />      
                <Route path="/Companyi6" element={<Companyi6/>} />    
                <Route path="/Companyi7" element={<Companyi7/>} />       
                <Route path="/Companyi8" element={<Companyi8/>} />    
                <Route path="/Companyi9" element={<Companyi9/>} /> 
                <Route path="/ContactCompany" element={<ContactCompany/>} /> 

            </Routes>

            {showNotification && (
                <div className="cartNotification">
                    <span>✓</span>
                    Your item is successfully added to cart!
                </div>
            )}

            {showSecondNotification && (
                <div className="secondNotification">
                    <span>✓</span>
                    Your item is successfully added to cart!
                </div>
            )}

            {showThirdNotification && (
                <div className="thirdNotification">
                    <span>✓</span>
                    The purchase process had been successfully completed. You will recieve you orde
                </div>
            )}

            {showFourthNotification && (
                <div className="fourthNotification">
                    <span>✓</span>
                    Your message had been successfully reiceved. We will reply back within the next 48 hours.
                </div>
            )}
            <FooterNew />
        </BrowserRouter>
    );
}

export default App;*/