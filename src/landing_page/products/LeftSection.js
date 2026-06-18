import React from 'react'



function LeftSection({imageURL, productName,productDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return (
        <div className="container border-top mt-5">
            <div className="row">
                <div className="col-1"></div>
            <div className="col-5 mt-5 p-5">
                <img src={imageURL} alt="" />
            </div>
            <div className="col-1"></div>
            <div className="col-5 mt-5 p-5">
                <h1>{productName}</h1>
                <p>{productDescription}</p>
                <div>
                <a href={tryDemo} style={{textDecoration:"none"}}>Try demo<i class="fa-solid fa-arrow-right-long"></i></a>
                <a href={learnMore} style={{marginLeft:"100px",textDecoration:"none"}}>Learn more<i class="fa-solid fa-arrow-right-long"></i></a>
                </div>
                <div className='mt-3'>
                <a href={googlePlay} style={{textDecoration:"none"}}><img src="media/googlePlayBadge.svg" alt="" /></a>
                <a href={appStore} style={{marginLeft:"50px",textDecoration:"none"}}><img src="media/appstoreBadge.svg" alt="" /></a>
                </div>
            </div>
            <div className="col-1"></div>
            </div>
        </div>
     );
}

export default LeftSection;