import React from 'react'


function Stats() {
    return ( 
        <div className="container p-3">
            <div className="row p-5">
                <div className="col-6 p-5">
                    <h1 className='fs-2 mb-4'>Trust with confidence</h1>

                    <h2 className='fs-4 mb-2'>Customer-first always</h2>
                    <p className='text-muted'>That's wyh 13+ crore customers trust TradePlus with 3.5+ lakh crores worth of equity investments</p>

                    <h2 className='fs-4 mb-2'>No Spam or gimmicks</h2>
                    <p className='text-muted'> No gimmicks, spam,"gamification", or annoying push notification.High quality apps that you use at your pace,the way you like</p>

                    <h2 className='fs-4 mb-2'>The TradePlus universe</h2>
                    <p className='text-muted'>Not just an app, but a whole ecosystem.Out investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

                    <h2 className='fs-4 mb-2'>Do better with money</h2>
                    <p className='text-muted'>With initivates like Nudge and kill Switch , we don't facilities transactions, but actively help you do better with your money.</p>
                </div>
                <div className="col-6 p-5">
                    <img src="media/ecosystem.png" style={{width:"90%"}} alt="" />
                    <div className='text-center'>
                        <a href=""  className='mx-5' style={{textDecoration:"none"}}>Explore our products <i class="fa-solid fa-arrow-right-long"></i></a>
                        <a href=""  className='' style={{textDecoration:"none"}}>Try kite <i class="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;