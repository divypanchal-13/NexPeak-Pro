import React from 'react';

function Education() {
    return (
        <div className='container '>
            <div className='row mt-5 mb-5 pt-5'>
                <div className='col-6 p-5'>
                    <img src='/images/education.svg' alt='' />
                </div>
                <div className='col-6 p-5 mt-5'>
                    <h1 className='fs-3 mb-5'>Free and open market education</h1>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a className="icon-link icon-link-hover text-decoration-none" href="#">
                        Varsity
                        <svg xmlns="http://www.w3.org/2000/svg" className="bi" viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                        </svg>
                    </a>
                    <br /><br />
                    <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a className="icon-link icon-link-hover text-decoration-none" href="#">
                        TradingQ&A
                        <svg xmlns="http://www.w3.org/2000/svg" className="bi" viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Education;