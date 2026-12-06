import './Companyi1.css'
import {ChevronLeft} from "lucide-react";

function Company6 () {
    return (
        <div className= "companyInfo">
            <p className="companyName">TerraBloom </p>
            <p className="description3">Description</p>
            <p className="information">TerraBloom Agriculture develops smart farming systems and precision agriculture 
            technologies to support modern farming practices. Its solutions help farmers monitor crops, analyze 
            agricultural data, and manage resources more efficiently. The company aims to make agriculture more 
            productive, adaptable, and sustainable.</p>
            <button className="InvestN">Invest Now</button>
            <button className="contactC">Contact TerraBloom</button>
            <img className="logo" src="public/Images/4.png" alt= "Logo Design" />
            <img className="statisitcs" src="public/Images/Company5.png" alt= "Logo Design" />
            <a href="./Investments"><ChevronLeft className="backButton" size={24}/></a>
        </div>
    );
};
export default Company6;