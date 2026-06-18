import React from 'react'



function Team() {
    return ( 
                <div className="container">
            <div className="row border-top">
                <h1 className=' text-center mt-5'>People</h1>
            </div>
             <div className="row  text-muted " style={{
                lineHeight:"1.8",fontSize:"1.2em"
             }}>
                <div className="col-6 p-5 text-center">
                    <img src="media/founder.png" style={{borderRadius:"100%",width:"50%"
                    }} alt="" className='mb-2'/>
                    <h4 className='mt-3 fs-5'>DIVYA SUNDRIYAL</h4>
                    <h5>Founder ,CEO</h5>
                </div>
                <div className="col-6 p-5">
                <p>
               Divya Sundriyal bootstrapped and founded TradePlus in 2026 to overcome the hurdles he faced during his decade long stint as a trader. Today, TradePlus has changed the landscape of the Indian industry.
</p>
                <p>
                    Divya had been a member of the SEBI Secondary Market Committee (SMAC) and the Market Data Advisory Committee (MDAC).
                </p>
                <p>
                    Divya likes to play guitar a lot and playing badminton.
                </p>
                <p>Connect <a href="" style={{textDecoration:"none"}}>onHomepage</a>/ <a href="" style={{textDecoration:"none"}}> TradingQnA </a> / <a href="" style={{textDecoration:"none"}}>Twitter </a></p>
                </div>
            </div>
        </div>
     );
}

export default Team;