import React from 'react';

function Stats() {
    return (
        <div className='container'>
            <div className='row mt-5 mb-5 pt-5'>
                <div className='col-6 m-auto '>
                    <h1 className='mb-5 fs-2'>Trust with confidence</h1>
                    <h2 className='fs-4'>Customer-first always</h2>
                    <p className='mb-4 me-4 '>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
                    <h2 className='fs-4'>No spam or gimmicks</h2>
                    <p className='mb-4 me-4 text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a className='text-decoration-none' href="#">Our philosophies.</a></p>

                    <h2 className='fs-4'>The NexPeak universe</h2>
                    <p className='mb-4 me-4 text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

                    <h2 className='fs-4' >Do better with money</h2>
                    <p className='mb-4 me-4 text-muted'>With initiatives like <a className='text-decoration-none' href="#">Nudge</a> and <a className="text-decoration-none" href="#">Kill Switch</a>, we don't just facilitate transactions, but actively help you do better with your money.</p>

                </div>
                <div className='col-6 m-auto text-center'>
                    <img src='/images/ecosystem.png' alt='Ecosystem' className='w-100 m-auto' />
                    <a className="icon-link icon-link-hover text-decoration-none" href="#">
                        Explore our products
                        <svg xmlns="http://www.w3.org/2000/svg" className="bi" viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                        </svg>
                    </a>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <a className="icon-link icon-link-hover text-decoration-none" href="#">
                        Try Kite demo
                        <svg xmlns="http://www.w3.org/2000/svg" className="bi" viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Stats;