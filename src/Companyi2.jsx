import './Companyi1.css'
import {ChevronLeft} from "lucide-react";

function Company2 () {
    return (
        <div className= "companyInfo">
            <p className="companyName">Nexora AI</p>
            <p className="description3">Description</p>
            <p className="information">Nexora AI develops intelligent automation systems and machine-learning software 
            that help businesses improve productivity and make smarter decisions. Its technology allows organizations 
            to analyze information, automate repetitive tasks, and streamline daily operations. The company aims to
            make advanced artificial intelligence accessible and practical across different industries.</p>
            <button className="InvestN">Invest Now</button>
            <button className="contactC">Contact Nexora AI</button>
            <img className="logo" src="public/Images/7.png" alt= "Logo Design" />
            <img className="statisitcs" src="public/Images/Company1.png" alt= "Logo Design" />
            <a href="./Investments"><ChevronLeft className="backButton" size={24}/></a>
        </div>
    );
};
export default Company2;