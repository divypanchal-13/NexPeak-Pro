import React from 'react';

function Hero() {
    return ( 
        <div className="container">
            <div className="hero-section text-center my-5 py-5 ">
                <h1>NexPeak Products</h1>
                <h3 className='text-muted fs-4 my-4'>Sleek, modern, and intuitive trading platforms</h3>
                <p>Check out our <a href=""className='text-decoration-none'>investment offerings →</a> </p>
            </div>
            <hr className='pb-5 ' />
        </div>
     );
}

export default Hero;