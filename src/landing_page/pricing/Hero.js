import React from 'react'




function Hero() {
    return (
        <div className="container border-bottom">
            <div className="row p-5 mb-5 text-center ">
                <h1 className='mb-5'>Pricing</h1>
                <p className='mb-5  fs-5 text-muted'> Free equity investment and flat ₹20 traday and F&O trades</p>
                <div className="col-4 border-top">
                    <img src="media/pricing0.svg" alt="" style={{width:"80%"}} />
                </div>
                <div className="col-4 border-top">
                    <img src="media/intradayTrades.svg" alt="" style={{width:"80%"}}/>
                </div>
                <div className="col-4 border-top">
                    <img src="media/pricing0.svg" alt=""style={{width:"80%"}} />
                </div>

                <div className="col-4">
                     <h1 className='fs-2'>Free Equity delivery</h1>
                </div>
                <div className="col-4">
                    <h1 className='fs-2'>Intraday and F&O trades</h1>
                    </div>
                <div className="col-4">
                    <h1 className='fs-2 '>Free direct MF</h1>
                </div>
                <div className="col-4 text-muted fs-6">
                    <p>All equity delivery investment (NSE,BSE) <br />
                    are absolutely free-0 brokerage </p>
                </div>
                <div className="col-4 text-muted fs-6">
                    <p>Flat Rs. 20 or 0.03%(whichever is lower) <br /> per executed order on traday trades <br /> across equity,currency,and commodity <br /> trades</p>
                </div>
                <div className="col-4 text-muted fs-6 ">
                    All direct mutual fund investment are <br /> absolutely free-<i class="fa-solid fa-indian-rupee-sign"></i>0 commission and DP <br /> charges.
                </div>
            </div>
        </div>
      );
}

export default Hero;