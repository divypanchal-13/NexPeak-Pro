import React from 'react';

function RightSection({
    imageURL, productName, productDescription, learnMore
}) {
    return (
        <div className="container text-center">
            <div className="row my-5 text-center justify-content-center">

                <div className="col-4 text-start d-flex flex-column justify-content-center text-muted">
                    <h2>{productName}</h2>
                    <p>{productDescription}</p>
                    <div className='my-4'>
                        <a href={learnMore} className='text-decoration-none'>LearnMore →</a>
                    </div>
                </div>
                <div className="col-md-5 me-5 px-5">
                    <img src={imageURL} />
                </div>
                
            </div>
        </div>
    );
}

export default RightSection;