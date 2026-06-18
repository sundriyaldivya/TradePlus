import React from 'react'



function Brokerage() {
    return ( 
        <div className="container border-top">
            <div className="row">
                <div className="col-9 mt-5">
                    <h1 className='text-center fs-4 text-primary'>Brokerage calculator</h1>
                    <ul className='text-muted p-4 fs-6'>
                        <li className='mb-2'>Call & Trade RMS auto-squareoff:Additioanl charges of ₹50 + GST per order.</li>
                        <li className='mb-2'>Digital contract notes will be sent via e-mail</li>
                        <li className='mb-2'>Physical copies of contract notes, if required, shall be charged ₹20 per contract note.Courier charges apply.</li>
                        <li className='mb-2'>For NRI account (non-PSI) 0.5% or ₹100 per executed order for quity (whichever is lower).</li>
                        <li className='mb-2'>For NRI account (PSI)0.5% or ₹200 per executed order for quity (whichever is lower).</li>
                        <li>If the account is in debit balance, any order places will be charges ₹40 per executed order instead of ₹20 per executed order.</li>
                    </ul>
                </div>
                <div className="col-3 mt-5">
                    <h1 className='text-primary fs-3'>List of charges</h1>
                </div>
            </div>
        </div>
     );
}

export default Brokerage;