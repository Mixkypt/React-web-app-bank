import Navbar from './component/Navbar/Navbar';
import { Card } from 'primereact/card';

function Contact(){
    return(
        <>
            <Navbar />
            <div className='grid container' style={{display: "flex", justifyContent: "center"}}>
                <Card className='' style={{width:"70%"}}>
                    <h1 className='mt-0 mb-5'>CONTACT US</h1>
                    Name<br />
                    <input type='text'/><br />
                    Description<br />
                    <input type='text'/><br />
                    <button type='summit'>summit</button>
                </Card>
            </div>
        </>   
    )
}

export default Contact;