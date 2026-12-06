import './Companyi1.css'
import {ChevronLeft} from "lucide-react";

function Company9 () {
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
export default Company9;