import React from 'react';

function Hero() {
    return (
        <div className="container text-center">
            <div className="row justify-content-evenly">
                <div className='my-5'>
                    <h1>Pricing</h1>
                    <p className='fs-5 text-muted'>List of all charges and taxes</p>
                </div>
                <div className="col-4">
                    <img src="/images/pricing0.svg" alt="" className='w-75' />
                    <h3>Free equity delivery</h3>
                    <p className='text-muted pt-3 px-5'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col-4">
                    <img src="/images/intradayTrades.svg" alt="" className='w-75' />
                    <h3>Intraday and F&O trades</h3>
                    <p className='text-muted pt-3 px-5'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col-4">
                    <img src="/images/pricingMF.svg" alt="" className='w-75' />
                    <h3>Free direct MF</h3>
                    <p className='text-muted pt-3 px-5'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
    );
}

export default Hero;