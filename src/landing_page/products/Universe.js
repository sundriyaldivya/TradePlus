import React from 'react'



function Universe() {
    return ( 
        <div className="container border-top mt-5">
            <div className="row text-center ">
                <p className='mt-5'>Want to know more about our technology stack? Check out the TradePlus.tech blog.</p>
                <h1 className='mt-5 mb-3'>The TradePlus Universe</h1>
                <p className='mt-2'>Extend your trading and investment experince even further with our partnere platforms.</p>
            <div className="col-4  p-3 mt-5">
                <img src="media/smallcaseLogo.png" className='mb-4' alt="" />
                <p className='text-small text-muted mb-5'>Thematic investment platform</p>
            </div>
            <div className="col-4 p-3 mt-5">
                <img src="media/streakLogo.png"  className='mb-4' alt="" style={{width:"50%"}}/>
                <p className='text-small text-muted mb-5'>Algo and stratergy platforms</p>
            </div>
            <div className="col-4 p-3 mt-5">
                <img src="media/sensibullLogo.svg"  className='mb-4' alt="" style={{width:"50%"}}/>
                <p className='text-small text-muted mb-5'>Options trading platform</p>
            </div>
            <div className="col-4">
                 <img src="media/zerodhaFundhouse.png"  className='mb-4' alt=""style={{width:"50%"}} />
                <p className='text-small text-muted'>Asset managment</p>
            </div>
            <div className="col-4">
                <img src="media/goldenpiLogo.png"  className='mb-4' alt=""style={{width:"50%"}} />
                <p className='text-small text-muted'>Bonds trading platform</p>
            </div>
            <div className="col-4">
                <img src="media/dittoLogo.png" className='mb-4' alt="" style={{width:"40%"}}/>
                <p className='text-small text-muted mb-5'>Insurance</p>
            </div>
             <button className='p-2 btn btn-primary fs-7 mb-5 mt-5' style={{width:"15%" ,margin:"0 auto"}}>SignUp Now</button>
        </div>
        </div>
     );
}

export default Universe;