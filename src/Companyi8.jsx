import './Companyi1.css'
import {ChevronLeft} from "lucide-react";

function Company8 () {
    return (
        <div className= "companyInfo">
            <p className="companyName">AeroNova Aerospace</p>
            <p className="description3">Description</p>
            <p className="information">AeroNova Aerospace develops satellite systems, aviation monitoring software, 
            and advanced aerospace data solutions. Its technologies support satellite operations, aviation 
            research, navigation, and aerospace information analysis. The company aims to advance aerospace 
            innovation through modern engineering and reliable data systems.</p>
            <button className="InvestN">Invest Now</button>
            <button className="contactC">Contact AeroNova Aerospace</button>
            <img className="logo" src="public/Images/6.png" alt= "Logo Design" />
            <img className="statisitcs" src="public/Images/Company8.png" alt= "Logo Design" />
            <a href="./Investments"><ChevronLeft className="backButton" size={24}/></a>
        </div>
    );
};
export default Company8;