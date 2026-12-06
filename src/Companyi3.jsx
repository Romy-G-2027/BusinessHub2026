import './Companyi1.css'
import {ChevronLeft} from "lucide-react";

function Company3 () {
    return (
        <div className= "companyInfo">
            <p className="companyName">Brainwave</p>
            <p className="description3">Description</p>
            <p className="information">Brainwave Neuroscience specializes in cognitive science, neural technology, 
            and digital neuroscience solutions. It develops tools that help researchers and educational institutions
            study memory, attention, learning, and brain activity. Its mission is to advance scientific understanding
            of the human brain through research and innovation.</p>
            <button className="InvestN">Invest Now</button>
            <button className="contactC">Contact Brainwave</button>
            <img className="logo" src="public/Images/8.png" alt= "Logo Design" />
            <img className="statisitcs" src="public/Images/Company2.png" alt= "Logo Design" />
            <a href="./Investments"><ChevronLeft className="backButton" size={24}/></a>
        </div>
    );
};
export default Company3;