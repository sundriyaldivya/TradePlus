import React from 'react'


function Hero() {
    return ( 
        <>
        <section className="container-fluid" id='support'>
            <div className="p-3" id='supportWrapper'>
                <h4 className='mt-4 '>Support Portal</h4>
                <a href="">Track Ticket</a>
            </div>
                <div className=" row p-5 " >
                    <div className="col-6 p-5">
                        <h1 className='fs-4 mb-3'>Search for an answer or browser help topics to create a ticket</h1>
                        <input type="text" name="" id="" placeholder='Eg: how do i activate f&O, why is my order getting rejected' className='mb-3'/><br />
                        <a href="" className='d-inline-block me-3'>Track opening Account</a>
                        <a href="" className='d-inline-block me-3'>Track segment activation</a>
                        <a href="" className='d-inline-block me-3'>Intraday margins</a>
                        <a href="" className='d-inline-block me-3'>Kite user manaual</a>
                    </div>
                    <div className="col-6 p-3">
                            <h1 className='fs-4 mb-4 ms-auto'>Featured</h1>
                            <ol>
                            <li>
                                <a href="" className='d-block mb-2' >Current Takeover and Delisting - January 2024</a>
                            </li>
                            <li>
                            <a href="">Latest INtraday leverages - MIS & CO</a>
                            </li>
                            </ol>
                    </div>
            </div>
        </section>
        </>
     );
}

export default Hero;