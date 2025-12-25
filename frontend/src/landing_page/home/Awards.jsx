import React from 'react';

function Awards() {
    return (
        <div className='container '>
            <div className='row mt-5 mb-5 pt-5'>
                <div className='col-6 p-5'>
                    <img src='media/images/largestBroker.svg' alt='' />
                </div>
                <div className='col-6 p-5 mt-5'>
                    <h1>Largest stock broker in India</h1>
                    <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    <div className='row mt-5'>
                        <div className='col-6'>
                            <ul>
                                <li><p>Futures and Options</p></li>
                                <li><p>Stocks & IPOs</p></li>
                                <li><p>Commodity derivatives</p></li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li><p>Direct mutual funds</p></li>
                                <li><p>Currency derivatives</p></li>
                                <li><p>Bonds and Government securities</p></li>
                            </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png' alt='' className='w-100'/>
                </div>
            </div>
        </div>
    );
}

export default Awards;