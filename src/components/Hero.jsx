import React from "react";
import wave from "../assets/wave-hero.svg";

export default function Hero(){
  return (
    <section className="hero card" aria-labelledby="hero-heading">
      <div className="circle big" aria-hidden="true"></div>
      <div className="hero-inner">
        <h1 id="hero-heading"> GentleTech Ticket management</h1>
        <p className="track">Track, update and resolve tickets with an ease-to-use apllication.</p>
      </div>

      <div className="circle small" aria-hidden="true"></div>

      {/* <div className="wave" dangerouslySetInnerHTML={{__html: wave}} aria-hidden="true"></div> */}
      <img src={wave} alt="" className="wave" aria-hidden="true" />
    </section>
  );
}
