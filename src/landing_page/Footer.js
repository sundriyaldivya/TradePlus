import React from 'react'


function Footer() {
    return (
        <footer style={{backgroundColor:"rgb(250,250,250)"}}>
        <div className="container border-top mt-5 p-4">
            <div className="row mt-5" style={{textDecoration:"none"}}>
                <div className="col">
                    <img src="media/mainlogo.png" className='mb-3' style={{width:"50%"}} alt="" />
                    <p> &copy; 2010-2024,Not TradePlus Broking Ltd. All rights reserved</p>
                </div>
        <div className="col">
            <p>Company</p>
            <a href=""className="text-muted text-decoration-none d-block mb-2">About</a> 
            <a href=""className="text-muted text-decoration-none d-block mb-2">Products</a> 
            <a href=""className="text-muted text-decoration-none d-block mb-2">Pricing</a>
            <a href=""className="text-muted text-decoration-none d-block mb-2">Referral Programe</a>
            <a href=""className="text-muted text-decoration-none d-block mb-2">Carrers</a>
            <a href=""className="text-muted text-decoration-none d-block mb-2">Zerodha.tech</a>
            <a href=""className="text-muted text-decoration-none d-block mb-2">Press & media</a>
            <a href=""className="text-muted text-decoration-none d-block mb-2">Zerodha cares (CSR)</a>

        </div>
        <div className="col">
            <p>Support</p>
            <a href=""className="text-muted text-decoration-none d-block mb-2">Contact</a> 
            <a href=""className="text-muted text-decoration-none d-block mb-2">Support portal</a> 
            <a href=""className="text-muted text-decoration-none d-block mb-2">Z-Connect blog</a>
            <a href=""className="text-muted text-decoration-none d-block mb-2">List of Charges</a>
            <a href=""className="text-muted text-decoration-none d-block mb-2">Downloads & resources</a>
        </div>
        <div className="col">
            <p>Account</p>
            <a href=""className="text-muted text-decoration-none d-block mb-2">Open an Account</a> 
            <a href=""className="text-muted text-decoration-none d-block mb-2">Funds Transfer</a> 
            <a href=""className="text-muted text-decoration-none d-block mb-2">60 days challenge</a>
        </div>

            </div>
            <div className='mt-5 text-muted' style={{fontSize:"14px"}}>
            <p>TradePlus Broking Ltd.: Member of NSE & BSE SEBI Registration no.: INZ0000031633 CDSL: Depositry services through TradePlus Securities Pvt. Ltd. SEBI Registration no.: IN-DP-100-2015 COmmodity Trading through TradePlus Commodities pvt. Ltd. MCX: 46026 SEBI Registration no.:27364832764 Registered Adress:TradePlus Broking Ltd ,#153/154 ,4th 56075,Cross,Dollars Colony, Opp. Clarence Public School,J.P Nagar 4th Phase, BEngaluru 573673, Karnatakak , India. For any complaints pertainign to securities broking please write to complant@TradePlus.com , for Dp realted to dp@TradePlus.com. Please ensure you carefully read the Risk Disclousure as prescribed by SEBI | ICF</p>
            <p>
                <p>
Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances. Investments in securities market are subject to market risks; read all the related documents carefully before investing. "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary."
</p>
            </p>
            <p>INvestments in securities market are subject to market risks: read all the documents carefully before investing. </p>
            <p>Prevenet unauthirised trasactions in you account. Update your mobile number and the email adress with you stock broker. Receives information of you trsaction dailiy to daily on your resgistered email and th emobile number as well.</p>
        </div>
        </div>
        </footer>
      );
}

export default Footer;