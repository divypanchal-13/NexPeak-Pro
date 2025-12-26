import React from 'react';
import { Link } from 'react-router-dom';
import TeamMember from './TeamMember';
import teamData from './teamData';


function Team() {
  return (
    <div className="container">

      <div className="text-center mt-3 mb-5 py-5">
        <h3 >People</h3>
      </div>
      <div className="row mt-5 fs-5 d-flex justify-content-center">
        <div className="col-1"></div>
        <div className="col-4 text-center">
          <img src="/images/ceoImg.png" alt="CEO_image" className='border border-black rounded-circle teamHeroImg mb-4' />
          <p className='fs-4'>Divy Panchal</p>
          <p className='text-muted '>Founder, CEO</p>
        </div>
        <div className="col-6 text-muted ">
          <p >Divy bootstrapped and founded NexPeak in 2020 to overcome the hurdles he faced during his decade long stint as a trader. Today, NexPeak has changed the landscape of the Indian broking industry.</p>
          <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
          <p>Playing basketball is his zen</p>
          <p >Connect on <Link to="/" className='text-decoration-none'>Homepage</Link> / <a href="" className='text-decoration-none'>TradingQnA</a> / <a href="" className='text-decoration-none'>Twitter</a></p>
        </div>
      </div>
      <div className="row mt-5 pt-5">
        {teamData.map((member, index) => (
          <TeamMember
            key={index}
            name={member.name}
            role={member.role}
            image={member.image}
          />
        ))}
      </div>
    </div>
  )
}

export default Team;