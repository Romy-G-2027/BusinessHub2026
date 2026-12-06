import './Companyi1.css'
import {ChevronLeft} from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import InvestNow from './InvestNow';

function Company () {
    const navigate = useNavigate();
    const [isInvestOpen, setIsInvestOpen] = useState(false);
    return (
        <div className= "companyInfo">
            <p className="companyName">Voltaris Energy</p>
            <p className="description3">Description</p>
            <p className="information">Voltaris Energy specializes in advanced battery storage systems and intelligent 
            energy-management technologies. Its solutions help commercial buildings and industrial facilities store 
            and manage electricity more efficiently. The company aims to support modern energy infrastructure
            through battery innovation and smarter energy management.</p>
            <button className="InvestN" onClick={() => setIsInvestOpen(true)}>Invest Now</button>
            <button className="contactC" onClick={() => navigate('/ContactCompany')}>Contact Voltaris Energy</button>
            <img className="logo" src="public/Images/3.png" alt= "Logo Design" />
            <img className="statisitcs" src="public/Images/Company6.png" alt= "Logo Design" />
            <a href="./Investments"><ChevronLeft className="backButton" size={24}/></a>
            {isInvestOpen && (
                <InvestNow
                    closePopup={() => setIsInvestOpen(false)}
                />
            )}
        </div>
    );
};
export default Company;

/*
function Company () {
    return (
        <div className= "companyInfo">
            <p className="companyName">TerryYield</p>
            <p className="description3">Description</p>
            <p className="information">TerraYield is a sustainable agriculture and eco-investing platform that helps
            people support responsible farming, renewable energy, and reforestation projects while building long-term 
            wealth. It connects individuals with environmentally focused investment opportunities that aim to generate
            financial returns while supporting meaningful environmental initiatives. Its mission is to connect
            financial growth with environmental progress and long-term sustainability.</p>
            <button className="InvestN">Invest Now</button>
            <button className="contactC">Contact TerraYield</button>
            <img className="logo" src="public/Images/i1.png" alt= "Logo Design" />
            <img className="statisitcs" src="public/Images/Company0.png" alt= "Logo Design" />
            <a href="./Investments"><ChevronLeft className="backButton" size={24}/></a>
        </div>
    );
};
export default Company;
*/
/*import React, { useState } from "react";
import InvestNow from "./InvestNow";
import { useNavigate } from 'react-router-dom';


function CompanyInformation () {
        const [isInvestNowVisible, setIsInvestNowVisible] = useState(false);

    const handleInvestNowClick = () => {
        setIsInvestNowVisible(true);
    };

    const closeInvestNow = () => {
        setIsInvestNowVisible(false);
    };
    return (
        <div className="allInfo">
            <h1>heading</h1>
            <button className="lButton" onClick={() => navigate('/ServiceN2')}>Learn More</button>

            <button onClick={handleInvestNowClick}>
            Invest Now
        </button>
        </div>
    )
}*/