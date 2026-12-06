import "./ServiceN4.css"
import {Clock, Crown, Check, ShieldAlert, SendHorizontal, Package, DollarSign, X, CalendarClock, ChevronLeft, ClipboardList, Square, ShoppingCartPlus } from "lucide-react";
import React, { useState } from "react";
import MakeOrder from "./MarketplacePOP";

function ServiceNumber4({ onAddToCart }) {
    /*const [showBox, setShowBox] = usestate(false);*/
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="Servicesf">
            <p className="tinyMarketplacef">Marketplace</p>
            <h2 className="STf">12 Social Media Posts</h2> 
            <span className="PriceNf">$14.99</span>
            <img src="public/Images/Service4.png" alt="LogoDesign" className="ServiceImagef" />
            <p className="ServiceNamef">12 Social Media Posts</p>
            <Clock className="timef" size={24} />
            <span className="weeksf">5-10 Days</span>
            <span className="ratesf"><span className="stars2">★★★★★ </span><span className="NumberOfRates2f">(25)</span></span>
            <p className="Tagf">Advertisements</p>
            <p className="Tagf">Social Media</p>

            <a href="./Marketplace"><ChevronLeft className="backf" size={24}/></a>

            <button onClick={() => setIsOpen(true)} className="addToCartf">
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

            <hr className="Dividerf"/> {/* Line */}

            <h2 className="Descriptionf">Description</h2>
            <Check className="checkf"size={24} />
            <p className="Descriptionif">Twelve Custom Post Designs: A collection of twelve professionally
             designed social media graphics tailored to your business, with layouts suitable for promotions,
              announcements, product highlights, and service showcases.</p>
            <Check className="checkf" size={24} />
            <p className="Descriptionif">Branded Promotional Content: Visually engaging compositions that 
            incorporate your brand colors, logo, typography, and relevant imagery to communicate
             your business message clearly.</p>
            <Check className="checkf" size={24} />
            <p className="Descriptionif">Varied Content Layouts: A selection of visual formats designed to 
            accommodate different types of posts, helping your social media content maintain variety while 
            following a consistent design direction.</p>
            <Check className="checkf" size={24} />
            <p className="Descriptionif">Platform-Ready Graphics: Digital designs prepared in suitable 
            dimensions for your selected social media platforms, with clear text placement and
             carefully balanced visual elements.</p>

            <hr className="DividerTwf"/> {/* Line */}

            <ShieldAlert className="alertf" size={24} />
            <span className="Noticef">Important Notice</span>
            <p className="NoticeText">Business Hub offers select services, including the Golden Package, at reduced, startup-friendly prices to make 
            professional business support more accessible. In exchange, Business Hub may receive 2–5% equity in the company as it grows, 
            while investment opportunities may involve a 2–5% equity stake**, subject to mutual agreement between all parties. All equity 
            arrangements, percentages, and conditions will be clearly established and documented in advance to ensure transparency, fairness, 
            and shared long-term growth.</p>

            <hr className="DividerTHf" /> {/* Line */}
            <p className="DescriptionTf">Feedback</p>

            <div className="allfeedbackf">
                <div className="Feedbackf">
                    
                    <div className="SmallBlackSquaref"/>
                    <div className="SmallWhiteSquaref"/>
                    <p className="quotationMarksP1f">"</p>
                    <p className="feedbackTextf">The twelve designs gave my page a consistent visual style while allowing each post to communicate 
                    something different about my business</p>
                    <p className="quotationMarksP2f">"</p>
                    <img src="public/Images/Feedback1.jpg" alt="ChloeMartin" width="200" height="200" className="avatarf"/>
                    <p className="FeedbackWriterf">Chloe Martin</p>
                    <p className="FeedbackStarsf">★★★★★</p>

                </div>

                <div className="Feedbackf">
                    
                    <div className="SmallBlackSquaref"/>
                    <div className="SmallWhiteSquaref"/>
                    <p className="quotationMarksP1f">"</p>
                    <p className="feedbackTextf">The graphics were polished, well structured, and ready to use, making it 
                    easier to organize my upcoming social media content.</p>
                    <p className="quotationMarksP2f">"</p>
                    <img src="public/Images/Feedback2.jpg" alt="AdamFarouk" width="200" height="200" className="avatarf"/>
                    <p className="FeedbackWriterf">Adam Farouk</p>
                    <p className="FeedbackStarsf">★★★★★</p>

                </div>

                <div className="Feedbackf">
                    
                    <div className="SmallBlackSquaref"/>
                    <div className="SmallWhiteSquaref"/>
                    <p className="quotationMarksP1f">"</p>
                    <p className="feedbackTextf">I liked how the designs balanced creativity with readability while keeping my 
                    business branding consistent throughout the collection.</p>
                    <p className="quotationMarksP2f">"</p>
                    <img src="public/Images/Feedback3.jpg" alt="SophiaBennett" width="200" height="200" className="avatarf"/>
                    <p className="FeedbackWriterf">Isabella Reed</p>
                    <p className="FeedbackStarsf">★★★★☆</p>
                    
                </div>
            </div>

            <input type="search" placeholder="| GIVE FEEDBACK HERE" className="typeFf"/>
            <span className="uratef">☆☆☆☆☆</span>
            <SendHorizontal className="sendf"size={24} />

            <MakeOrder
                isOpen={isOpen}
                closeMakeOrder={() => setIsOpen(false)}
                onAddToCart={onAddToCart}
            />

        </div>
    );
}

export default ServiceNumber4;