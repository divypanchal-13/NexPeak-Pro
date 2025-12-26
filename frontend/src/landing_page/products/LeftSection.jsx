import React from 'react';

function LeftSection({
    imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore
}) {
    return (
        <div className="container text-center">
            <div className="row my-5 justify-content-around">
                <div className="col-4">
                    <img src={imageURL} />
                </div>
                <div className="col-4 ms-4 ps-5 text-start d-flex flex-column justify-content-center text-muted">
                    <h2>{productName}</h2>
                    <p>{productDescription}</p>
                    <div className='my-4'>
                        <a href={tryDemo} className='me-5 text-decoration-none'>Try Demo →</a>
                        <a href={learnMore} className='ms-5 text-decoration-none'>LearnMore →</a>
                    </div>
                    <div >
                        <a href={googlePlay} className='me-4'><img src="/images/googlePlayBadge.svg" /></a>
                        <a href={appStore}><img src="/images/appStoreBadge.svg" /></a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;