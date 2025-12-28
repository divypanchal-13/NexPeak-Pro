import React from 'react';
import SupportAccordion from './SupportAccordion';

function Hero() {
    return (
        <div className="supportHero-fluid">
            <div className='px-5 py-5 mb-2 bg-body-secondary text-body '>
                <div className="mx-5">
                    <div className="d-flex justify-content-between align-items-center mb-3 ms-4 me-5">
                        <h1> Support Portal</h1>
                        <button className='btn btn-primary btn-sm'>My tickets</button>
                    </div>
                    <form role="search">
                        <div className="input-group ms-3 ">
                            <span className="input-group-text bg-white border-end-0">
                                <i className="fa-solid fa-magnifying-glass text-muted"></i>
                            </span>
                            <input
                                type="search"
                                className="form-control border-start-0 py-3 me-5"
                                placeholder="Eg: How do I open my account, How do I activate F&O..."
                                aria-label="Search"
                            />
                        </div>
                    </form>
                </div>
            </div>

            <div className="SupportAccordion my-5 row">
                <div className="col-8">
                    <SupportAccordion />
                </div>
                <div className="col-3 pe-5 my-3 ms-5">
                    <div className="list-group ">
                        <li className="list-group-item active" aria-current="true">Quick Links</li>
                        <a href="#" className="list-group-item list-group-item-action">1. Track account opening</a>
                        <a href="#" className="list-group-item list-group-item-action">2. Track segment activation</a>
                        <a href="#" className="list-group-item list-group-item-action">3. Intraday margins</a>
                        <a href="#" className="list-group-item list-group-item-action">4. Kite user manual</a>
                        <a href="#" className="list-group-item list-group-item-action">5. Learn how to create a ticket</a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;
