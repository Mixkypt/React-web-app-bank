import React, { useRef } from "react";
import Navbar from "./component/Navbar/Navbar";
import './App.css';
import Section from './component/Section';
import { Card } from "primereact/card";
import { Cardd } from "./component/Cardd";

function Home() {
    const explore = useRef(null);

    const scorllToExplore = () => {
        if(explore.current){
            explore.current.scrollIntoView({behavior:"smooth"});
        }
    }
    
    return (
        <>
            <Navbar />
            <Section scorllToExplore={scorllToExplore} />
            <Card>
                <h1 ref={explore} className="text-6xl mt-0 mb-7" style={{justifyContent: "center", textAlign:"center"}}>Explore T-T Bank</h1>
                <div className="" style={{ display: "flex", justifyContent: "center", width: "100%" }}>
                    <Cardd
                        imgSrc="picture/saving.jpg"
                        imgAlt="Piggy Bank"
                        title="Benefits of saving"
                        description="Learn more how saving benifits you're life"
                        buttonText="SAVING NOW!"
                        link="./service"
                    />
                    <Cardd
                        imgSrc="picture/bank.jpg"
                        imgAlt="Service"
                        title="Search for our service"
                        description="Check out more service"
                        buttonText="SEARCH SERVICE NOW!"
                        link="./service"
                    />
                </div>
                <div className="mt-8" style={{display: "flex", justifyContent: "center", width: "100%" }}>
                    <Cardd
                        imgSrc="picture/coin.jpg"
                        imgAlt="Coin"
                        title="Register for Event"
                        description="Check out for our Event"
                        buttonText="REGISTER NOW!"
                        link="./About"
                    />
                    <Cardd
                        imgSrc="picture/professional.jpg"
                        imgAlt="Contact Us"
                        title="Contact Us"
                        description="Contact to our pofessional"
                        buttonText="CONTACT NOW!"
                        link="./Contact"
                    />
                </div>
            </Card>
        </>
    );
}

export default Home;
