import React from 'react'



function RightSection({imageURL, heading, description, learnMore}) {
    return ( 
        <div className="container mt-5 border-top">
            <div className="row">
                <div className="col-1"></div>
                <div className="col-5 mt-5 p-5">
                    <h1>{heading}</h1>
                    <p className='fs-6 text-muted'>{description}</p>
                    <a href={learnMore} className='fs-6 mt-3' style={{textDecoration:"none"}}>Learn More<i class="fa-solid fa-arrow-right-long "></i></a>
                </div>
                <div className="col-5">
                <img src={imageURL} alt="" style={{width:"80%"}} />
                </div>
                <div className="col-1"></div>
            </div>
        </div>
     );
}

export default RightSection;