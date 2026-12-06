import "./ServiceN8.css"
import {Clock, Crown, Check, ShieldAlert, SendHorizontal, Package, DollarSign, X, CalendarClock, ChevronLeft, ClipboardList, Square, ShoppingCartPlus } from "lucide-react";
import React, { useState } from "react";
import MakeOrder from "./MarketplacePOP";

function ServiceNumber8({ onAddToCart }) {
    /*const [showBox, setShowBox] = usestate(false);*/
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="Servicese">
            <p className="tinyMarketplacee">Marketplace</p>
            <h2 className="STe">How to manage my company</h2> 
            <span className="PriceNe">$14.99</span>
            <img src="public/Images/Service8.png" alt="FromScratchtoProPackage" className="ServiceImagee" />
            <p className="ServiceNamee">How to manage my company</p>
            <Clock className="timee" size={24} />
            <span className="weekse">1 Day</span>
            <span className="ratese"><span className="stars2e">★★★★★ </span><span className="NumberOfRates2e">(25)</span></span>
            <p className="Tage">Courses</p>
            <p className="Tage">Educational</p>

            <a href="./Marketplace"><ChevronLeft className="backe" size={24}/></a>

            <button onClick={() => setIsOpen(true)} className="addToCarte">
               Add To Cart
            </button>
           {/* { showBox && (
                <div className="AddToCart">
                    <h2>Hello</h2>
                    <p>hi</p>
                    <button>Hey there</button>
                </div>
           )} */}
        {/*</div>*/}

            <hr className="Dividere"/> {/* Line */}

            <h2 className="Descriptione">Description</h2>
            <Check className="checke"size={24} />
            <p className="Descriptionie">Business Planning and Organization: Practical guidance on goal setting,
             task prioritization, business planning, and organizing daily responsibilities to manage your company effectively.</p>
            <Check className="checke" size={24} />
            <p className="Descriptionie">Daily Operations Management: Strategies for creating workflows,
             coordinating responsibilities, organizing business processes, and managing routine company activities.</p>
            <Check className="checke" size={24} />
            <p className="Descriptionie">Business Decision-Making: Educational guidance on problem-solving,
             resource allocation, evaluating opportunities, and making informed business management decisions.</p>
            <Check className="checke" size={24} />
            <p className="Descriptionie">Performance and Growth Planning: Frameworks for reviewing business goals,
             monitoring performance, identifying challenges, and planning future business improvements.</p>

            <hr className="DividerTwe"/> {/* Line */}

            <ShieldAlert className="alerte" size={24} />
            <span className="Noticee">Important Notice</span>
            <p className="NoticeText">Business Hub offers select services, including the Golden Package, at reduced, startup-friendly prices to make 
            professional business support more accessible. In exchange, Business Hub may receive 2–5% equity in the company as it grows, 
            while investment opportunities may involve a 2–5% equity stake, subject to mutual agreement between all parties. All equity 
            arrangements, percentages, and conditions will be clearly established and documented in advance to ensure transparency, fairness, 
            and shared long-term growth.</p>

            <hr className="DividerTHe" /> {/* Line */}
            <p className="DescriptionTe">Feedback</p>

            <div className="allfeedbacke">
                <div className="Feedbacke">
                    
                    <div className="SmallBlackSquaree"/>
                    <div className="SmallWhiteSquaree"/>
                    <p className="quotationMarksP1e">"</p>
                    <p className="feedbackTexte">The material explained business management clearly,
                     making the topics easier to understand. I found the planning guidance especially useful.</p>
                    <p className="quotationMarksP2e">"</p>
                    <img src="public/Images/Feedback1.jpg" alt="JamesMitchell" width="200" height="200" className="avatare"/>
                    <p className="FeedbackWritere">James Mitchell</p>
                    <p className="FeedbackStarse">★★★★★</p>

                </div>

                <div className="Feedbacke">
                    
                    <div className="SmallBlackSquaree"/>
                    <div className="SmallWhiteSquaree"/>
                    <p className="quotationMarksP1e">"</p>
                    <p className="feedbackTexte">The topics were well organized and provided helpful 
                    insights into managing business operations. The material made concepts easier to follow.</p>
                    <p className="quotationMarksP2e">"</p>
                    <img src="public/Images/Feedback2.jpg" alt="SophiaWilliams" width="200" height="200" className="avatare"/>
                    <p className="FeedbackWritere">Sophia Williams</p>
                    <p className="FeedbackStarse">★★★★★</p>

                </div>

                <div className="Feedbacke">
                    
                    <div className="SmallBlackSquaree"/>
                    <div className="SmallWhiteSquaree"/>
                    <p className="quotationMarksP1e">"</p>
                    <p className="feedbackTexte">The resources offered a useful approach to organizing business
                     activities and decisions. I appreciated the simple, professional presentation.</p>
                    <p className="quotationMarksP2e">"</p>
                    <img src="public/Images/Feedback3.jpg" alt="OmarBennett" width="200" height="200" className="avatare"/>
                    <p className="FeedbackWritere">Omar Bennett</p>
                    <p className="FeedbackStarse">★★★★☆</p>
                    
                </div>
            </div>

            <input type="search" placeholder="| GIVE FEEDBACK HERE" className="typeFe"/>
            <span className="uratee">☆☆☆☆☆</span>
            <SendHorizontal className="sende"size={24} />
            <MakeOrder
                isOpen={isOpen}
                closeMakeOrder={() => setIsOpen(false)}
                onAddToCart={onAddToCart}
            />
        </div>
    );
}

export default ServiceNumber8;