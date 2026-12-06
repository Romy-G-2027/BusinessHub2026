import "./ServiceN9.css"
import {Clock, Crown, Check, ShieldAlert, SendHorizontal, Package, DollarSign, X, CalendarClock, ChevronLeft, ClipboardList, Square, ShoppingCartPlus } from "lucide-react";
import React, { useState } from "react";
import MakeOrder from "./MarketplacePOP";

function ServiceNumber9({ onAddToCart }) {
    /*const [showBox, setShowBox] = usestate(false);*/
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="Servicesn">
            <p className="tinyMarketplacen">Marketplace</p>
            <h2 className="STn">Access & acceptance for investments </h2> 
            <span className="PriceNn">$14.99</span>
            <img src="public/Images/Service9.png" alt="access&acceptanceforinvestments " className="ServiceImagen" />
            <p className="ServiceNamen">Access & acceptance for investments </p>
            <Clock className="timen" size={24} />
            <span className="weeksn">1 Day</span>
            <span className="ratesn"><span className="stars2n">★★★★★ </span><span className="NumberOfRates2n">(25)</span></span>
            <p className="Tagn">Courses</p>
            <p className="Tagn">Educational</p>

            <a href="./Marketplace"><ChevronLeft className="backn" size={24}/></a>

            <button onClick={() => setIsOpen(true)} className="addToCartn">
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

            <hr className="Dividern"/> {/* Line */}

            <h2 className="Descriptionn">Description</h2>
            <Check className="checkn"size={24} />
            <p className="Descriptionin">Investor Pitch Deck Design: A professional presentation 
            outlining your business concept, value proposition, target market, business model, and growth strategy.</p>
            <Check className="check" size={24} />
            <p className="Descriptionin">Company Profile Presentation: A branded company overview highlighting 
            your mission, services, market positioning, business objectives, and essential company information.</p>
            <Check className="checkn" size={24} />
            <p className="Descriptionin">Investment Proposal Materials: Professionally formatted documents
             presenting the funding opportunity, intended use of funds, business milestones, and proposed investment terms.</p>
            <Check className="checkn" size={24} />
            <p className="Descriptionin">Financial Visualizations: Clear charts, graphs, and supporting graphics that
             present financial figures, market information, and business projections in an organized format.</p>

            <hr className="DividerTwn"/> {/* Line */}

            <ShieldAlert className="alertn" size={24} />
            <span className="Noticen">Important Notice</span>
            <p className="NoticeText">Business Hub offers select services, including the Golden Package, at reduced, startup-friendly prices to make 
            professional business support more accessible. In exchange, Business Hub may receive 2–5% equity in the company as it grows, 
            while investment opportunities may involve a 2–5% equity stake, subject to mutual agreement between all parties. All equity 
            arrangements, percentages, and conditions will be clearly established and documented in advance to ensure transparency, fairness, 
            and shared long-term growth.</p>

            <hr className="DividerTHn" /> {/* Line */}
            <p className="DescriptionTn">Feedback</p>

            <div className="allfeedbackn">
                <div className="Feedbackn">
                    
                    <div className="SmallBlackSquaren"/>
                    <div className="SmallWhiteSquaren"/>
                    <p className="quotationMarksP1n">"</p>
                    <p className="feedbackTextn">The presentation organized our business opportunity into a clear,
                     professional format. The layouts helped present our ideas effectively.</p>
                    <p className="quotationMarksP2n">"</p>
                    <img src="public/Images/Feedback1.jpg" alt="AlexanderBrooks" width="200" height="200" className="avatarn"/>
                    <p className="FeedbackWritern">Alexander Brooks</p>
                    <p className="FeedbackStarsn">★★★★★</p>

                </div>

                <div className="Feedbackn">
                    
                    <div className="SmallBlackSquaren"/>
                    <div className="SmallWhiteSquaren"/>
                    <p className="quotationMarksP1n">"</p>
                    <p className="feedbackTextn">The pitch deck combined structured information with professional visuals.
                     I appreciated how clearly the important details were organized.</p>
                    <p className="quotationMarksP2n">"</p>
                    <img src="public/Images/Feedback2.jpg" alt="IsabellaCarter" width="200" height="200" className="avatarn"/>
                    <p className="FeedbackWritern">Isabella Carter</p>
                    <p className="FeedbackStarsn">★★★★★</p>

                </div>

                <div className="Feedbackn">
                    
                    <div className="SmallBlackSquaren"/>
                    <div className="SmallWhiteSquaren"/>
                    <p className="quotationMarksP1n">"</p>
                    <p className="feedbackTextn">The charts and layouts made our business 
                    information easier to follow. The finished materials looked polished and professional.</p>
                    <p className="quotationMarksP2n">"</p>
                    <img src="public/Images/Feedback3.jpg" alt="RyanAnderson" width="200" height="200" className="avatarn"/>
                    <p className="FeedbackWritern">Ryan Anderson</p>
                    <p className="FeedbackStarsn">★★★★☆</p>
                    
                </div>
            </div>

            <input type="search" placeholder="| GIVE FEEDBACK HERE" className="typeFn"/>
            <span className="uraten">☆☆☆☆☆</span>
            <SendHorizontal className="sendn"size={24} />
            <MakeOrder
                isOpen={isOpen}
                closeMakeOrder={() => setIsOpen(false)}
                onAddToCart={onAddToCart}
            />

        </div>
    );
}

export default ServiceNumber9;