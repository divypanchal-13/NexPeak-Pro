import React from "react";

function Pricing() {
    return (
        <div className="container">
            <div className="row mt-5 mb-5 pt-5">
                <div className="col-4 m-auto pt-5">
                    <h1 className="mb-3">Unbeatable pricing</h1>
                    <p>
                        We pioneered the concept of discount broking and price transparency
                        in India. Flat fees and no hidden charges.
                    </p>
                    <a
                        className="icon-link icon-link-hover text-decoration-none"
                        href="#"
                    >
                        See pricing
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="bi"
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                        >
                            <path d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                        </svg>
                    </a>
                </div>
                <div className="col-2"></div>
                <div className="col-6 mt-5">
                    <div className="row text-center">
                        <div className="col border p-5">
                            <h1>₹0</h1>
                            <p>Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className="col border p-5">
                            <h1>₹20</h1>
                            <p>Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;
