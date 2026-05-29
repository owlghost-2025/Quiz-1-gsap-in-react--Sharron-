import "../style/S6.css";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { FaArrowUpLong } from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

function Section6New() {
  const phoneAnimation = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".outer-pink-box-6", {
        rotate: -3,
        duration: 0.3,
        ease: "power1.out",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(".outer-black-box-6", {
        rotate: 3,
        duration: 0.3,
        ease: "power1.out",
        repeat: -1,
        yoyo: true,
      });

      const tl6 = gsap.timeline({
        scrollTrigger: {
          trigger: phoneAnimation.current,
          pin: true,
          scrub: true,
          start: "5% top",
          end: "+=1000",
        },
      });

      tl6
        .set(".section-6-about-v2", { display: "none" })
        .to(".section-6-about-v1", { display: "none" })
        .to(".section-6-about-v2", { display: "block" });

      // step 1
      tl6.to(".l2-6", { y: -190, x: -385, duration: 5, ease: "Power4.in" });

      // step 2
      tl6.to(
        ".l3-6",
        { y: -240, x: -175, duration: 5, ease: "Power4.in" },
        "<",
      );

      // step 3
      tl6.to(
        ".l4-6",
        { y: -130, x: -190, duration: 5, ease: "Power4.in" },
        "<",
      );

      // step 4
      tl6.to(
        ".l5-6",
        { y: -125, x: -160, duration: 5, ease: "Power4.in" },
        "<",
      );
    });

    return () => ctx.revert();
  }, []);
  return (
    <div className="section-padding zalando-sans-expanded-font">
      <div ref={phoneAnimation} className="section-6">
        <div className="section-6-about-v1">
          <div className="text-6">
            <h2>Segalanya, Dirancang Ramping</h2>
            <h1>Layar Depan ArmorGlass</h1>
            <p>
              Corning® Gorilla® Glass 7i tahan lebih banyak benturan dan lebih
              kuat terhadap goresan — <br /> tak mudah tergores oleh kunci,
              koin, atau bahkan pisau.
            </p>
          </div>

          <div className="flying-box-6">
            {/* pink */}
            <div className="outer-pink-box-6">
              <div className="pink-box-6 zalando-sans-expanded-font">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <h2
                    style={{
                      margin: "0",
                      color: "white",
                      fontSize: "2vw",
                    }}
                  >
                    200%
                  </h2>

                  <FaArrowUpLong color="white" size="2vw" />
                </div>

                <p style={{ margin: "0", color: "white", fontSize: "1.4vw" }}>
                  Tahan Jatuh <br />& Gores
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="section-6-about-v2">
          <div className="text-6">
            <h2>Segalanya, Dirancang Ramping</h2>
            <h1>
              Aluminium Standar <br />
              AeroSpace
            </h1>
            <p>
              Alloy berkekuatan tinggi yang sama seperti di smartphone flagship
              premium — kini dirancang dengan daya tahan tarik dan tekan yang
              lebih kuat.
            </p>
          </div>

          <div className="flying-box-6-v2">
            {/* black */}
            <div className="outer-black-box-6">
              <div className="black-box-6 zalando-sans-expanded-font">
                <div className="black-box-left-6">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <h2
                      style={{
                        margin: "0",
                        color: "white",
                        fontSize: "2vw",
                      }}
                    >
                      37.5%
                    </h2>

                    <FaArrowUpLong color="white" size="2vw" />
                  </div>

                  <p>Kekuatan Tekan</p>
                </div>

                <div className="black-box-right-6">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <h2
                      style={{
                        margin: "0",
                        color: "white",
                        fontSize: "2vw",
                      }}
                    >
                      18.3%
                    </h2>

                    <FaArrowUpLong color="white" size="2vw" />
                  </div>

                  <p style={{ fontSize: "1vw" }}>Tahan Tarik</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="phone-animation-con">
          <div className="phone-animations-img">
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-blue-bg-pc.webp"
              className="l1-6"
            />
            {/* hp layer 1 */}
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-explode-part-1-pc.webp"
              className="l2-6"
            ></img>
            {/* hp layer 2 */}
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-explode-part-2-pc.webp"
              className="l3-6"
            ></img>
            {/* hp layer 3 */}
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-explode-part-3-pc.webp"
              className="l4-6"
            ></img>
            {/* hp layer 4 */}
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-explode-part-4-pc.webp"
              className="l5-6"
            ></img>
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-shadow-mask-pc.webp"
              className="l6-6"
            />
            <img
              src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/hot/hot-60-pro/sec6/pc/sec6-corning-logo-pc.webp"
              className="l7-6"
            ></img>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section6New;