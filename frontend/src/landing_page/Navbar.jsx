import React from 'react';

function Navbar() {
  return (
    <nav className="navbar fixed-top bg-white navbar-expand-lg border-bottom navbar-light">
      <div className="container">
        {/* <a className="navbar-brand fs-2 px-5" href="#">
          <img src="/images/Brand-LOGO.svg" alt="Logo" width="30" height="24" className="d-inline-block align-text-auto me-2" />
          NexPeak
        </a> */}
        <a class="navbar-brand" href="#">
          <img src="/images/Brand-Logo1.svg" alt="Logo" height="55" className='navbar-brand' />
        </a>


        <form className="d-flex" role="search">
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto px-5">
              <li className="nav-item px-2">
                <a className="nav-link" href="#">Signup</a>
              </li>
              <li className="nav-item px-2">
                <a className="nav-link" href="#">About</a>
              </li>
              <li className="nav-item px-2">
                <a className="nav-link" href="#">Products</a>
              </li>
              <li className="nav-item px-2">
                <a className="nav-link" href="#">Pricing</a>
              </li>
              <li className="nav-item px-2">
                <a className="nav-link" href="#">Support</a>
              </li>
            </ul>
          </div>

        </form>
      </div>
    </nav >
  );
}

export default Navbar;