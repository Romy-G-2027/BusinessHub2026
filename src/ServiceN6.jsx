import "./ServiceN6.css"
import {Clock, Crown, Check, ShieldAlert, SendHorizontal, Package, DollarSign, X, CalendarClock, ChevronLeft, ClipboardList, Square, ShoppingCartPlus } from "lucide-react";
import React, { useState } from "react";
import MakeOrder from "./MarketplacePOP";

function ServiceNumber6({ onAddToCart }) {
    /*const [showBox, setShowBox] = usestate(false);*/
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="Servicess">
            <p className="tinyMarketplaces">Marketplace</p>
            <h2 className="STs">5 Video Advertisements</h2> 
            <span className="PriceNs">$19.99</span>
            <img src="public/Images/Service6.png" alt="VideoAdvertisements" className="ServiceImages" />
            <p className="ServiceNames">5 Video Advertisements</p>
            <Clock className="times" size={24} />
            <span className="weekss">5-10 Days</span>
            <span className="ratess"><span className="stars2">★★★★★ </span><span className="NumberOfRates2s">(25)</span></span>
            <p className="Tags">Advertisements</p>
            <p className="Tags">Printable Flyers</p>

            <a href="./Marketplace"><ChevronLeft className="backs" size={24}/></a>

            <button onClick={() => setIsOpen(true)} className="addToCarts">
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

            <hr className="Dividers"/> {/* Line */}

            <h2 className="Descriptions">Description</h2>
            <Check className="checks"size={24} />
            <p className="Descriptionis">Five Custom Video Advertisements: Five professionally edited promotional videos created
             to present your products, services, or business offerings through carefully arranged visuals and a clear advertising message.</p>
            <Check className="checks" size={24} />
            <p className="Descriptionis">Branded Motion Graphics: Animated text, transitions, and graphic elements 
            that incorporate your brand identity and create a cohesive visual presentation throughout each video.</p>
            <Check className="checks" size={24} />
            <p className="Descriptionis">Promotional Storytelling and Editing: Structured video sequences that organize footage, 
            imagery, and messaging into engaging advertisements designed around your campaign objectives and target audience.</p>
            <Check className="checks" size={24} />
            <p className="Descriptionis">Digital Advertising Deliverables: Exported video files prepared for your selected digital platforms,
             with appropriate aspect ratios, resolution, and formatting based on the agreed distribution requirements.</p>

            <hr className="DividerTws"/> {/* Line */}

            <ShieldAlert className="alerts" size={24} />
            <span className="Notices">Important Notice</span>
            <p className="NoticeText">Business Hub offers select services, including the Golden Package, at reduced, startup-friendly prices to make 
            professional business support more accessible. In exchange, Business Hub may receive 2–5% equity in the company as it grows, 
            while investment opportunities may involve a 2–5% equity stake**, subject to mutual agreement between all parties. All equity 
            arrangements, percentages, and conditions will be clearly established and documented in advance to ensure transparency, fairness, 
            and shared long-term growth.</p>

            <hr className="DividerTHs" /> {/* Line */}
            <p className="DescriptionTs">Feedback</p>

            <div className="allfeedbacks">
                <div className="Feedbacks">
                    
                    <div className="SmallBlackSquares"/>
                    <div className="SmallWhiteSquares"/>
                    <p className="quotationMarksP1s">"</p>
                    <p className="feedbackTexts">The videos presented our products in a polished, 
                    professional format, and the editing created a consistent look across the campaign.</p>
                    <p className="quotationMarksP2s">"</p>
                    <img src="public/Images/Feedback1.jpg" alt="GabrielScott" width="200" height="200" className="avatars"/>
                    <p className="FeedbackWriters">Gabriel Scott</p>
                    <p className="FeedbackStarss">★★★★★</p>

                </div>

                <div className="Feedbacks">
                    
                    <div className="SmallBlackSquares"/>
                    <div className="SmallWhiteSquares"/>
                    <p className="quotationMarksP1s">"</p>
                    <p className="feedbackTexts">The motion graphics, transitions, and branded elements helped bring our
                     advertising concept together in a visually cohesive way.</p>
                    <p className="quotationMarksP2s">"</p>
                    <img src="public/Images/Feedback2.jpg" alt="LaylaOsman" width="200" height="200" className="avatars"/>
                    <p className="FeedbackWriters">Nour El-Sayed</p>
                    <p className="FeedbackStarss">★★★★★</p>

                </div>

                <div className="Feedbacks">
                    
                    <div className="SmallBlackSquares"/>
                    <div className="SmallWhiteSquares"/>
                    <p className="quotationMarksP1s">"</p>
                    <p className="feedbackTexts">The finished videos were professionally presented and formatted
                     for our intended platforms, making them convenient to incorporate into our marketing materials.</p>
                    <p className="quotationMarksP2s">"</p>
                    <img src="public/Images/Feedback3.jpg" alt="SophiaBennett" width="200" height="200" className="avatars"/>
                    <p className="FeedbackWriters">Lucas Bennett</p>
                    <p className="FeedbackStarss">★★★★☆</p>
                    
                </div>
            </div>

            <input type="search" placeholder="| GIVE FEEDBACK HERE" className="typeFs"/>
            <span className="urates">☆☆☆☆☆</span>
            <SendHorizontal className="sends"size={24} />
            <MakeOrder
                isOpen={isOpen}
                closeMakeOrder={() => setIsOpen(false)}
                onAddToCart={onAddToCart}
            />
        </div>
    );
}

export default ServiceNumber6;