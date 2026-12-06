import "./ServiceN3.css"
import {Clock, Crown, Check, ShieldAlert, SendHorizontal, Package, DollarSign, X, CalendarClock, ChevronLeft, ClipboardList, Square, ShoppingCartPlus } from "lucide-react";
import React, { useState } from "react";
import MakeOrder from "./MarketplacePOP";

function ServiceNumber3({ onAddToCart }) {
    /*const [showBox, setShowBox] = usestate(false);*/
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="Servicesh">
            <p className="tinyMarketplaceh">Marketplace</p>
            <h2 className="STh">Business Card + 2 Social Media Posts</h2> 
            <span className="PriceNh">$9.99</span>
            <img src="public/Images/Service3.png" alt="BusinessCard+2SocialMediaPosts" className="ServiceImageh" />
            <p className="ServiceNameh">Business Card + 2 Social Media Posts</p>
            <Clock className="timeh" size={24} />
            <span className="weeksh">3-7 Days</span>
            <span className="ratesh"><span className="stars2">★★★★★ </span><span className="NumberOfRates2h">(25)</span></span>
            <p className="Tagh">Business Card</p>
            <p className="Tagh">Social Media</p>
            <a href="./Marketplace"><ChevronLeft className="backh" size={24}/></a>

            <button onClick={() => setIsOpen(true)} className="addToCarth">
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

            <hr className="Dividerh"/> {/* Line */}

            <h2 className="Descriptionh">Description</h2>
            <Check className="checkh"size={24} />
            <p className="Descriptionih">Professional Business Card: A customized business card featuring
             your logo, company name, contact details, and relevant business information, arranged in a
             refined layout that reflects your brand identity.</p>
            <Check className="checkh" size={24} />
            <p className="Descriptionih">Front and Back Layout Design: A coordinated two-sided card 
            design that organizes essential information clearly while using the available space
             effectively for branding and contact details.</p>
            <Check className="checkh" size={24} />
            <p className="Descriptionih">Two Custom Social Media Graphics: Two professionally designed posts
             tailored to your brand, featuring suitable typography, imagery, promotional messaging,
              and platform-appropriate dimensions.</p>
            <Check className="checkh" size={24} />
            <p className="Descriptionih">Consistent Brand Styling: Matching colors, fonts, graphic 
            elements, and visual treatments across all three deliverables to create a unified appearance
             for online communication and in-person networking.</p>

            <hr className="DividerTwh"/> {/* Line */}

            <ShieldAlert className="alerth" size={24} />
            <span className="Noticeh">Important Notice</span>
            <p className="NoticeText">Business Hub offers select services, including the Golden Package, at reduced, startup-friendly prices to make 
            professional business support more accessible. In exchange, Business Hub may receive 2–5% equity in the company as it grows, 
            while investment opportunities may involve a 2–5% equity stake, subject to mutual agreement between all parties. All equity 
            arrangements, percentages, and conditions will be clearly established and documented in advance to ensure transparency, fairness, 
            and shared long-term growth.</p>

            <hr className="DividerTHh" /> {/* Line */}
            <p className="DescriptionTh">Feedback</p>

            <div className="allfeedbackh">
                <div className="Feedbackh">
                    
                    <div className="SmallBlackSquareh"/>
                    <div className="SmallWhiteSquareh"/>
                    <p className="quotationMarksP1h">"</p>
                    <p className="feedbackTexth">My business card and social media posts looked
                     coordinated and professional, giving my brand a much more consistent presentation.</p>
                    <p className="quotationMarksP2h">"</p>
                    <img src="public/Images/Feedback1.jpg" alt="OliviaCarter" width="200" height="200" className="avatarh"/>
                    <p className="FeedbackWriterh">Olivia Carter</p>
                    <p className="FeedbackStarsh">★★★★★</p>

                </div>

                <div className="Feedbackh">
                    
                    <div className="SmallBlackSquareh"/>
                    <div className="SmallWhiteSquareh"/>
                    <p className="quotationMarksP1h">"</p>
                    <p className="feedbackTexth">The layouts were clean and well organized, and the 
                    designs reflected the style I wanted for my company.</p>
                    <p className="quotationMarksP2h">"</p>
                    <img src="public/Images/Feedback2.jpg" alt="YusufIbrahim" width="200" height="200" className="avatarh"/>
                    <p className="FeedbackWriterh">Yusuf Ibrahim</p>
                    <p className="FeedbackStarsh">★★★★★</p>

                </div>

                <div className="Feedbackh">
                    
                    <div className="SmallBlackSquareh"/>
                    <div className="SmallWhiteSquareh"/>
                    <p className="quotationMarksP1h">"</p>
                    <p className="feedbackTexth">The designs made it easy to maintain a recognizable visual 
                    identity between my printed materials and social media.</p>
                    <p className="quotationMarksP2h">"</p>
                    <img src="public/Images/Feedback3.jpg" alt="SophiaBennett" width="200" height="200" className="avatarh"/>
                    <p className="FeedbackWriterh">Sophia Bennett</p>
                    <p className="FeedbackStarsh">★★★★☆</p>
                    
                </div>
            </div>

            <input type="search" placeholder="| GIVE FEEDBACK HERE" className="typeFh"/>
            <span className="urateh">☆☆☆☆☆</span>
            <SendHorizontal className="sendh"size={24} />
            <MakeOrder
                isOpen={isOpen}
                closeMakeOrder={() => setIsOpen(false)}
                onAddToCart={onAddToCart}
            />

    
        </div>
    );
}

export default ServiceNumber3;