import "./ServiceN5.css"
import {Clock, Crown, Check, ShieldAlert, SendHorizontal, Package, DollarSign, X, CalendarClock, ChevronLeft, ClipboardList, Square, ShoppingCartPlus } from "lucide-react";
import React, { useState } from "react";
import MakeOrder from "./MarketplacePOP";

function ServiceNumber5({ onAddToCart }) {
    /*const [showBox, setShowBox] = usestate(false);*/
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="Servicesi">
            <p className="tinyMarketplacei">Marketplace</p>
            <h2 className="STi">10 Printable Flyers</h2> 
            <span className="PriceNi">$16.99</span>
            <img src="public/Images/Service5.png" alt="LogoDesign" className="ServiceImagei" />
            <p className="ServiceNamei">10 Printable Flyers</p>
            <Clock className="timei" size={24} />
            <span className="weeksi">5-10 Days</span>
            <span className="ratesi"><span className="stars2i">★★★★★ </span><span className="NumberOfRates2i">(25)</span></span>
            <p className="Tagi">Advertisements</p>
            <p className="Tagi">Printable Flyers</p>

            <a href="./Marketplace"><ChevronLeft className="backi" size={24}/></a>

            <button onClick={() => setIsOpen(true)} className="addToCarti">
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

            <hr className="Divideri"/> {/* Line */}

            <h2 className="DescriptionRi">Description</h2>
            <Check className="checki"size={24} />
            <p className="Descriptionii">Ten Custom Flyer Designs: Ten professionally designed flyers tailored to your business, event, 
            campaign, or special offer, each organized to communicate the intended message through a clear and visually appealing layout.</p>
            <Check className="checki" size={24} />
            <p className="Descriptionii">Promotional Layout and Composition: Carefully arranged headlines, supporting text, imagery, and graphic
             elements that establish a clear visual hierarchy and make important information easy to locate.</p>
            <Check className="checki" size={24} />
            <p className="Descriptionii">Branding and Visual Customization: Customized colors, typography, logos, and supporting graphics
             that align each flyer with your company's identity and the specific purpose of the promotion.</p>
            <Check className="checki" size={24} />
            <p className="Descriptionii">Print-Ready File Preparation: High-resolution flyer files prepared for printing
             with appropriate dimensions and layout formatting, subject to the printing specifications agreed upon for the project.</p>

            <hr className="DividerTwi"/> {/* Line */}

            <ShieldAlert className="alerti" size={24} />
            <span className="Noticei">Important Notice</span>
            <p className="NoticeText">Business Hub offers select services, including the Golden Package, at reduced, startup-friendly prices to make 
            professional business support more accessible. In exchange, Business Hub may receive 2–5% equity in the company as it grows, 
            while investment opportunities may involve a 2–5% equity stake, subject to mutual agreement between all parties. All equity 
            arrangements, percentages, and conditions will be clearly established and documented in advance to ensure transparency, fairness, 
            and shared long-term growth.</p>

            <hr className="DividerTHi" /> {/* Line */}
            <p className="DescriptionTi">Feedback</p>

            <div className="allfeedbacki">
                <div className="Feedbacki">
                    
                    <div className="SmallBlackSquarei"/>
                    <div className="SmallWhiteSquarei"/>
                    <p className="quotationMarksP1i">"</p>
                    <p className="feedbackTexti">The flyers presented our event information clearly and 
                    professionally, with layouts that made the important details easy to find.</p>
                    <p className="quotationMarksP2i">"</p>
                    <img src="public/Images/Feedback1.jpg" alt="NathanWilsonn" width="200" height="200" className="avatari"/>
                    <p className="FeedbackWriteri">Nathan Wilson</p>
                    <p className="FeedbackStarsi">★★★★★</p>

                </div>

                <div className="Feedbacki">
                    
                    <div className="SmallBlackSquarei"/>
                    <div className="SmallWhiteSquarei"/>
                    <p className="quotationMarksP1i">"</p>
                    <p className="feedbackTexti">The designs were attractive, well organized, and aligned with our
                     branding, making them suitable for our promotional materials.</p>
                    <p className="quotationMarksP2i">"</p>
                    <img src="public/Images/Feedback2.jpg" alt="LaylaOsman" width="200" height="200" className="avatari"/>
                    <p className="FeedbackWriteri">Layla Osman</p>
                    <p className="FeedbackStarsi">★★★★★</p>

                </div>

                <div className="Feedbacki">
                    
                    <div className="SmallBlackSquarei"/>
                    <div className="SmallWhiteSquarei"/>
                    <p className="quotationMarksP1i">"</p>
                    <p className="feedbackTexti">I appreciated the clear layouts and attention to detail, 
                    especially how the essential information stood out without overcrowding the design.</p>
                    <p className="quotationMarksP2i">"</p>
                    <img src="public/Images/Feedback3.jpg" alt="SophiaBennett" width="200" height="200" className="avatari"/>
                    <p className="FeedbackWriteri">Ryan Cooper</p>
                    <p className="FeedbackStarsi">★★★★☆</p>
                    
                </div>
            </div>

            <input type="search" placeholder="| GIVE FEEDBACK HERE" className="typeFi"/>
            <span className="uratei">☆☆☆☆☆</span>
            <SendHorizontal className="sendi"size={24} />
            <MakeOrder
                isOpen={isOpen}
                closeMakeOrder={() => setIsOpen(false)}
                onAddToCart={onAddToCart}
            />
        </div>
    );
}

export default ServiceNumber5;