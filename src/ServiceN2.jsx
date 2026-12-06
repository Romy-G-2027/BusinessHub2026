import "./ServiceN2.css"
import {Clock, Crown, Check, ShieldAlert, SendHorizontal, Package, DollarSign, X, CalendarClock, ChevronLeft, ClipboardList, Square, ShoppingCartPlus } from "lucide-react";
import React, { useState } from "react";
import MakeOrder from "./MarketplacePOP";

function ServiceNumber2({ onAddToCart }) {
    /*const [showBox, setShowBox] = usestate(false);*/
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="Services">
            <p className="tinyMarketplacet">Marketplace</p>
            <h2 className="STt">Logo Design</h2> 
            <span className="PriceNt">$7.99</span>
            <img src="public/Images/Service2.png" alt="LogoDesign" className="ServiceImaget" />
            <p className="ServiceNamet">Logo Design</p>
            <Clock className="timet" size={24} />
            <span className="weekst">1 - 3 Days</span>
            <span className="ratest"><span className="stars2t">★★★★★ </span><span className="NumberOfRates2">(25)</span></span>
            <p className="Tagt">Logo Design</p>
            <a href="./Marketplace"><ChevronLeft className="backt" size={24}/></a>

            <button onClick={() => setIsOpen(true)} className="addToCartt">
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

            <hr className="Dividert"/> {/* Line */}

            <h2 className="Descriptiont">Description</h2>
            <Check className="checkt"size={24} />
            <p className="Descriptionit">Custom Logo Creation: 
            A unique logo developed around your company's name, industry, audience,
             and personality, with a distinctive design that helps establish a recognizable brand identity.</p>
            <Check className="checkt" size={24} />
            <p className="Descriptionit">Typography and Color Selection: Carefully chosen fonts and colors
             that communicate your brand's character while maintaining a professional appearance and visual consistency</p>
            <Check className="checkt" size={24} />
            <p className="Descriptionit">Icon and Symbol Development: Custom visual symbols 
            or graphic elements designed to represent your business concept and 
            complement the overall logo composition.</p>
            <Check className="checkt" size={24} />
            <p className="Descriptionit">Digital Logo Deliverables: High-quality logo files 
            prepared for common digital applications, with suitable versions for websites,
            social media profiles, and other branded materials.</p>

            <hr className="Dividert"/> {/* Line */}

            <ShieldAlert className="alertt" size={24} />
            <span className="Noticet">Important Notice</span>
            <p className="NoticeText">Business Hub offers select services, including the Golden Package, at reduced, startup-friendly prices to make 
            professional business support more accessible. In exchange, Business Hub may receive 2–5% equity in the company as it grows, 
            while investment opportunities may involve a 2–5% equity stake, subject to mutual agreement between all parties. All equity 
            arrangements, percentages, and conditions will be clearly established and documented in advance to ensure transparency, fairness, 
            and shared long-term growth.</p>

            <hr className="DividerTwt" /> {/* Line */}
            <p className="DescriptionTt">Feedback</p>

            <div className="allfeedbackt">
                <div className="Feedbackt">
                    
                    <div className="SmallBlackSquaret"/>
                    <div className="SmallWhiteSquaret"/>
                    <p className="quotationMarksP1t">"</p>
                    <p className="feedbackTextt">The logo captured the personality of my business
                     perfectly, with a clean design that looks professional and memorable.</p>
                    <p className="quotationMarksP2t">"</p>
                    <img src="public/Images/Feedback1.jpg" alt="DanielBrooks" width="200" height="200" className="avatart"/>
                    <p className="FeedbackWritert">Daniel Brooks</p>
                    <p className="FeedbackStarst">★★★★★</p>

                </div>

                <div className="Feedbackt">
                    
                    <div className="SmallBlackSquaret"/>
                    <div className="SmallWhiteSquaret"/>
                    <p className="quotationMarksP1t">"</p>
                    <p className="feedbackTextt">I appreciated the thoughtful use of typography and color, 
                    which helped give my brand a distinctive and polished identity.</p>
                    <p className="quotationMarksP2t">"</p>
                    <img src="public/Images/Feedback2.jpg" alt="AmiraHassan" width="200" height="200" className="avatart"/>
                    <p className="FeedbackWritert">Amira Hassan</p>
                    <p className="FeedbackStarst">★★★★★</p>

                </div>

                <div className="Feedbackt">
                    
                    <div className="SmallBlackSquaret"/>
                    <div className="SmallWhiteSquaret"/>
                    <p className="quotationMarksP1t">"</p>
                    <p className="feedbackTextt">The final logo was versatile, easy to recognize, and suitable
                     for the different platforms where I present my business.</p>
                    <p className="quotationMarksP2t">"</p>
                    <img src="public/Images/Feedback3.jpg" alt="EthanMitchell" width="200" height="200" className="avatart"/>
                    <p className="FeedbackWritert">Ethan Mitchell</p>
                    <p className="FeedbackStarst">★★★★☆</p>
                    
                </div>
            </div>

            <input type="search" placeholder="| GIVE FEEDBACK HERE" className="typeFt"/>
            <span className="uratet">☆☆☆☆☆</span>
            <SendHorizontal className="sendt"size={24} />

            <MakeOrder
                isOpen={isOpen}
                closeMakeOrder={() => setIsOpen(false)}
                onAddToCart={onAddToCart}
            />

            {/* Question: The following lines under div id="MakeOrder" are supposed to be the make order
            or add to cart an item option, and we want it to pop when they click on the button 
            ADD TO CART, but I am not sure if I have to make a whole new page for it or if there 
            are lines within the same page to show this, because each item would need one of these 
            that's different in contnet? */}

            




            </div>
    );
}

export default ServiceNumber2;