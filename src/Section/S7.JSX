import "../style/S7.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger.js";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

function Section7() {
  const animationCrack = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".outer-pink-box-7",
        { rotate: 5 },
        {
          rotate: 10,
          duration: 0.5,
          ease: "power1.out",
          repeat: -1,
          yoyo: true,
        },
      );

      gsap.fromTo(
        ".outer-black-box-7",
        { rotate: -14 },
        {
          rotate: -9,
          duration: 0.5,
          ease: "power1.out",
          repeat: -1,
          yoyo: true,
        },
      );

      // text scrollteriger
      gsap.from(".text h2", {
        opacity: 0,
        y: 100,
        duration: 0.5,
        scrollTrigger: {
          trigger: animationCrack.current,
          start: "42% bottom",
          toggleActions: "play pause resume reset",
        },
      });

      gsap.from(".text h1", {
        opacity: 0,
        y: 100,
        duration: 0.5,
        scrollTrigger: {
          trigger: animationCrack.current,
          start: "47.5% bottom",
          toggleActions: "play pause resume reset",
        },
      });

      gsap.from(".text p", {
        opacity: 0,
        y: 100,
        duration: 0.5,
        scrollTrigger: {
          trigger: animationCrack.current,
          start: "55.5% bottom",
          toggleActions: "play pause resume reset",
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: animationCrack.current,
          start: "20% bottom",
          toggleActions: "play pause resume reset",
        },
      });

      tl.from(
        ".l1-7, .l6-7",
        {
          opacity: 0,
          duration: 0.3,
          ease: "power1.out",
          y: 100,
        },
        ">",
      );

      tl.from(
        ".l2-7",
        {
          y: -600,
          x: 600,
        },
        "+=0.3",
      );

      tl.from(".l3-7", { y: 600, x: -600 }, "<");

      tl.from(
        ".l4-7, .l5-7",
        {
          scale: 0.7,
          opacity: 0,
        },
        "-=0.1",
      );
    }, animationCrack);

    return () => ctx.revert();
  }, []);

  return (
    <div className="section-padding zalando-sans-expanded-font ">
      <div className="section-7" ref={animationCrack}>
        <div className="animation-con">
          <div className="animations-img">
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec7/pc/sec7-phone-bg-pc-v2.webp"
              className="l1-7"
            ></img>
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec7/pc/sec7-falling-phone-pc-v3.webp"
              className="l2-7"
            ></img>
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec7/pc/sec7-cracks-pc-v2.webp"
              className="l3-7"
            ></img>
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec7/pc/sec7-crack-effect-left-pc-v2.webp"
              className="l4-7"
            ></img>
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec7/pc/sec7-crack-effect-right-pc-v2.webp"
              className="l5-7"
            ></img>
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec7/pc/sec7-flip-pc-v2.webp"
              className="l6-7"
            ></img>
          </div>
        </div>

        <div className="section-7-about">
          <div className="text">
            <h2>Segalanya, Dirancang Ramping</h2>
            <h1>Struktur Tangguh</h1>
            <p>
              Struktur penyangga diperkuat untuk melindungi perangkat dari
              benturan dan jatuh sehari-hari.
            </p>
          </div>

          <div className="flying-box">
            {/* black */}
            <div className="outer-black-box-7">
              <div className="black-box-7 zalando-sans-expanded-font">
                <div className="black-box-left-7">
                  <h2
                    style={{
                      margin: "0",
                      textAlign: "center",
                      fontSize: "1.4vw",
                    }}
                  >
                    1.5 <br /> Meter
                  </h2>
                </div>

                <div className="black-box-right-7">
                  <p style={{ fontSize: "1vw" }}>
                    Tahan Jatuh <br />
                    dari Ketinggian
                  </p>
                </div>
              </div>
            </div>

            {/* pink */}
            <div className="outer-pink-box-7">
              <div className="pink-box-7 zalando-sans-expanded-font">
                <h2
                  style={{
                    margin: "0",
                    color: "white",
                    fontSize: "1.5vw",
                  }}
                >
                  Desain Penguat
                </h2>

                <p style={{ margin: "0", color: "white", fontSize: "1.14vw" }}>
                  di Empat Sudut
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section7;