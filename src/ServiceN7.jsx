import "./ServiceN7.css"
import {Clock, Crown, Check, ShieldAlert, SendHorizontal, Package, DollarSign, X, CalendarClock, ChevronLeft, ClipboardList, Square, ShoppingCartPlus } from "lucide-react";
import React, { useState } from "react";
import MakeOrder from "./MarketplacePOP";

function ServiceNumber7({ onAddToCart }) {
    /*const [showBox, setShowBox] = usestate(false);*/
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="Servicesv">
            <p className="tinyMarketplacev">Marketplace</p>
            <h2 className="STv">From Scratch to Pro Package</h2> 
            <span className="PriceNv">$19.99</span>
            <img src="public/Images/Service7.png" alt="FromScratchtoProPackage" className="ServiceImagev" />
            <p className="ServiceNamev">From Scratch to Pro Package</p>
            <Clock className="timev" size={24} />
            <span className="weeksv">1 Day</span>
            <span className="ratesv"><span className="stars2v">★★★★★ </span><span className="NumberOfRates2v">(25)</span></span>
            <p className="Tagv">Courses</p>
            <p className="Tagv">Educational</p>

            <a href="./Marketplace"><ChevronLeft className="backv" size={24}/></a>

            <button onClick={() => setIsOpen(true)} className="addToCartv">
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

            <hr className="Dividerv"/> {/* Line */}

            <h2 className="Descriptionv">Description</h2>
            <Check className="checkv"size={24} />
            <p className="Descriptioniv">Complete Brand Identity: A custom logo, brand colors, typography, and visual elements
             designed to establish a recognizable and professional business identity.</p>
            <Check className="checkv" size={24} />
            <p className="Descriptioniv">Professional Business Stationery: Customized business card and stationery 
            designs that reflect your brand and maintain consistency across business communications.</p>
            <Check className="checkv" size={24} />
            <p className="Descriptioniv">Branded Digital Content: Custom social media graphics and promotional visuals designed 
            to showcase your services and maintain a consistent online presence.</p>
            <Check className="checkv" size={24} />
            <p className="Descriptioniv">Integrated Marketing Materials: A coordinated collection of branding and 
            promotional designs that create a polished visual presentation across print and digital platforms.</p>

            <hr className="DividerTwv"/> {/* Line */}

            <ShieldAlert className="alertv" size={24} />
            <span className="Noticev">Important Notice</span>
            <p className="NoticeText">Business Hub offers select services, including the Golden Package, at reduced, startup-friendly prices to make 
            professional business support more accessible. In exchange, Business Hub may receive 2–5% equity in the company as it grows, 
            while investment opportunities may involve a 2–5% equity stake, subject to mutual agreement between all parties. All equity 
            arrangements, percentages, and conditions will be clearly established and documented in advance to ensure transparency, fairness, 
            and shared long-term growth.</p>

            <hr className="DividerTHv" /> {/* Line */}
            <p className="DescriptionTv">Feedback</p>

            <div className="allfeedbackv">
                <div className="Feedbackv">
                    
                    <div className="SmallBlackSquarev"/>
                    <div className="SmallWhiteSquarev"/>
                    <p className="quotationMarksP1v">"</p>
                    <p className="feedbackTextv">The package brought our branding together beautifully and 
                    gave our business a professional appearance. Everything felt consistent and carefully designed.</p>
                    <p className="quotationMarksP2v">"</p>
                    <img src="public/Images/Feedback1.jpg" alt="DanielFoster" width="200" height="200" className="avatarv"/>
                    <p className="FeedbackWriterv">Daniel Foster</p>
                    <p className="FeedbackStarsv">★★★★★</p>

                </div>

                <div className="Feedbackv">
                    
                    <div className="SmallBlackSquarev"/>
                    <div className="SmallWhiteSquarev"/>
                    <p className="quotationMarksP1v">"</p>
                    <p className="feedbackTextv">I loved how every design worked together to create a cohesive brand
                     identity. The materials gave our company a polished presentation.</p>
                    <p className="quotationMarksP2v">"</p>
                    <img src="public/Images/Feedback2.jpg" alt="MayaThompson" width="200" height="200" className="avatarv"/>
                    <p className="FeedbackWriterv">Maya Thompson</p>
                    <p className="FeedbackStarsv">★★★★★</p>

                </div>

                <div className="Feedbackv">
                    
                    <div className="SmallBlackSquarev"/>
                    <div className="SmallWhiteSquarev"/>
                    <p className="quotationMarksP1v">"</p>
                    <p className="feedbackTextv">The designs were clean, professional, and consistent across all materials. 
                    I appreciated the attention to detail and overall quality.</p>
                    <p className="quotationMarksP2v">"</p>
                    <img src="public/Images/Feedback3.jpg" alt="AdamRichardson" width="200" height="200" className="avatarv"/>
                    <p className="FeedbackWriterv">Adam Richardson</p>
                    <p className="FeedbackStarsv">★★★★☆</p>
                    
                </div>
            </div>

            <input type="search" placeholder="| GIVE FEEDBACK HERE" className="typeFv"/>
            <span className="uratev">☆☆☆☆☆</span>
            <SendHorizontal className="sendv"size={24} />
            <MakeOrder
                isOpen={isOpen}
                closeMakeOrder={() => setIsOpen(false)}
                onAddToCart={onAddToCart}
            />

        
        </div>
    );
}

export default ServiceNumber7;