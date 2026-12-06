import './Companyi1.css'
import {ChevronLeft} from "lucide-react";

function Company7 () {
    return (
        <div className= "companyInfo">
            <p className="companyName">Lumina Digital Health </p>
            <p className="description3">Description</p>
            <p className="information">Lumina Digital Health develops digital platforms that help healthcare 
            providers organize patient information and coordinate medical services. Its technology supports 
            communication, data management, and more efficient healthcare operations. The company aims to make 
            healthcare services more accessible, organized, and effective.</p>
            <button className="InvestN">Invest Now</button>
            <button className="contactC">Contact Lumina Digital Health</button>
            <img className="logo" src="public/Images/5.png" alt= "Logo Design" />
            <img className="statisitcs" src="public/Images/Company7.png" alt= "Logo Design" />
            <a href="./Investments"><ChevronLeft className="backButton" size={24}/></a>
        </div>
    );
};
export default Company7;