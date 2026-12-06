import './Companyi1.css'
import {ChevronLeft} from "lucide-react";

function Company4 () {
    return (
        <div className= "companyInfo">
            <p className="companyName">Vitanova Foods</p>
            <p className="description3">Description</p>
            <p className="information">Vitanova Foods develops nutritious food products and sustainable alternatives to traditional food production. 
            It combines nutritional research and modern food technology to create convenient products that support healthier lifestyles.
            The company aims to contribute to a healthier and more sustainable food industry.</p>
            <button className="InvestN">Invest Now</button>
            <button className="contactC">Contact Vitanova</button>
            <img className="logo" src="public/Images/1.png" alt= "Logo Design" />
            <img className="statisitcs" src="public/Images/Company3.png" alt= "Logo Design" />
            <a href="./Investments"><ChevronLeft className="backButton" size={24}/></a>
        </div>
    );
};
export default Company4;