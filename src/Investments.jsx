
import './Investments.css';
import { Search, SlidersHorizontal } from "lucide-react";
import { useNavigate } from 'react-router-dom';

function InvestmentsSearch() {
    const navigate = useNavigate();

    const companies = [
        {
            name: "Voltaris Energy",
            image: "public/Images/3.png",
            description: "Powering Progress, Storing Tomorrow. Develops advanced battery storage and energy-management solutions.",
            route: "/Companyi1"
        },
        {
            name: "Celestia Bioscience",
            image: "public/Images/2.png",
            description: "Discovering science, Advancing Life. Develops advanced biotechnology and laboratory solutions to support scientific research.",
            route: "/Companyi5"
        },
        {
            name: "TerraBloom",
            image: "public/Images/4.png",
            description: "Sustainable Farming. A Healthier Future. TerraBloom connects people with sustainable farms and eco-friendly projects, so you can invest in a greener tomorrow.",
            route: "/Companyi6"
        },
        {
            name: "Lumina",
            image: "public/Images/5.png",
            description: "Better Connections,Healthier Lives. Creates digital healthcare platforms that improve medical communication and coordination.",
            route: "/Companyi7"
        },
        {
            name: "AeroNova",
            image: "public/Images/6.png",
            description: "Beyond Horizons, Beyon Limits. Develops satellite technology and aerospace data systems to advance innovation.",
            route: "/Companyi8"
        },
        {
            name: "Nexora AI",
            image: "public/Images/7.png",
            description: "A Smarter Tomorrow. Develops intelligent AI and automation solutions that improve business productivity.",
            route: "/Companyi2"
        },
        {
            name: "Brainwave",
            image: "public/Images/8.png",
            description: "Better Brains. Brighter Futures.NeuroNest offers science-backed learning tools and brain wellness products to help you focus, feel balaned and reach your full potential.",
            route: "/Companyi3"
        },
        {
            name: "VitaNova",
            image: "public/Images/1.png",
            description: "A Healthier Tomorrow. Creates nutricious food products and sustainable alternatives for healthier lifestyles.",
            route: "/Companyi4"
        },
        {
            name: "TerraYield",
            image: "public/Images/i1.png",
            description: "A Healthier Tomorrow. Creates nutricious food products and sustainable alternatives for healthier lifestyles.",
            route: "/Companyi9"
        },
    ];

    return (
        <div id="InvestmentsGeneral">

            <h2 id="investmentTitle">Investments</h2>

            <input type="search" placeholder="Search" className="SearchB2"/>
            <Search size={24} className="icons2"/>
            <SlidersHorizontal size={24} className="icons2"/>
            
            {/*<div className="InvestmentSearch">
                <input type="search" placeholder="Search investments..." />
                <Search size={24} />
    </div>*/}

            <div className="InvestmentGrid">
                {companies.map((company) => (
                    <div className="iCard" key={company.name}>

                        <img
                            className="CompanyImage"
                            src={company.image}
                            alt={company.name}
                        />

                        

                        <h2 className="CompanyName">{company.name}</h2>

                        <p className="CompanyDescription">
                            {company.description}
                        </p>

                        <button
                            className="LearnMore"
                            onClick={() => navigate(company.route)}
                        >
                            Learn More
                        </button>

                    </div>
                ))}
            </div>

        </div>
    );
}

export default InvestmentsSearch;