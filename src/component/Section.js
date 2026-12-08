import React , { useRef } from "react";
import { Buttonpage } from "./Buttonpage";
import './Section.css';

function Section({scorllToExplore}) {
    return (
        <div className="sec-container">
            <video className="video-back" src="/video/money.mp4" autoPlay loop muted />
            <h1>LET US HELP PLAN YOUR FUTURE</h1>
            <p>What are you waitting for?</p>
            <div className="sec-btns">
                <Buttonpage onclick={scorllToExplore} className='btns' buttonStyle='btn--outline' buttonSize='btn--large'>GET START</Buttonpage>
                <Buttonpage to='./service' className='btns' buttonStyle='btn--primary' buttonSize='btn--large'>SAVE MONEY NOW<i className="fa-solid fa-money-bill ml-3"></i></Buttonpage>
            </div>
        </div>
    )
}

export default Section