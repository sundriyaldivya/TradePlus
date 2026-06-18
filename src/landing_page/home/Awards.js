import React from 'react'
function Awards() {
    return (
        <div className="container mt-5">
            <div className="row">
                <div className='col-6 p-5'>
                    <img src='media/largestBroker.svg' alt="" />
                </div>
                <div className='col-6 p-5 mt-3'>
                    <h1>Largest stock broker in India</h1>
                    <p className="mb-5" >2+ million Zerodha clients contributes to ober 15% of all the columes in India by trading and investing in:</p>
                    <div className="row">
                        <div className="col-6">
                            <ul>
                                <li className="mb-3">Futures and Options</li>
                                <li className="mb-3">Commodity and Derivatives</li>
                                <li>Currency derivatives</li>
                            </ul>
                        </div>
                        <div className="col-6">
                            <ul>
                                <li className="mb-3">Stocks & IPOs</li>
                                <li className="mb-3">Direct mutual funds</li>
                                <li>Bonds and Govt. Securities</li>
                            </ul>
                        </div>
                        <img src="media/pressLogos.png" style={{width:"90%"}} />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Awards;