import './Companyi1.css'
import {ChevronLeft} from "lucide-react";

function Company5 () {
    return (
        <div className= "companyInfo">
            <p className="companyName">Celestia BioScience </p>
            <p className="description3">Description</p>
            <p className="information">Celestia BioScience develops advanced laboratory 
            technologies, molecular analysis systems, and scientific testing solutions. 
            It works with research institutions to support biological studies and improve 
            scientific research methods. The company aims to contribute to scientific 
            discovery through biotechnology and continuous innovation.</p>
            <button className="InvestN">Invest Now</button>
            <button className="contactC">Contact Celestia BioScience</button>
            <img className="logo" src="public/Images/2.png" alt= "Logo Design" />
            <img className="statisitcs" src="public/Images/Company4.png" alt= "Logo Design" />
            <a href="./Investments"><ChevronLeft className="backButton" size={24}/></a>
        </div>
    );
};
export default Company5;