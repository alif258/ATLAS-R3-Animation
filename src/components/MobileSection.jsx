import React, { useState } from "react";
import AtlasImage from "../assets/AtlasR301.png";
import MeetingMonitor from "../assets/MeetingMonitor.png";
import WebcamImage from "../assets/5-MP-HD-Webcam.png";
import BlackScreenPC from "../assets/blackScreenPc.png";
import ProcessorImage from "../assets/AMDRyzen5-3500U-2.png";
import GraphicsImage from "../assets/GraphicsCore.png";
import LifestyleImage from "../assets/Lifestyle-Image.png";
import AtlasLogo from "../assets/atlaslogo.png";
import Cercle01 from "../assets/cercle01.svg";
import Cercle02 from "../assets/cercle02.svg";
import Cercle03 from "../assets/cercle03.png";
import { useEffect } from "react";
import Cores from "../assets/Cores.png";
import Clock from "../assets/Clock.png";
import Cache from "../assets/Cache-Memory.png";





export default function MobileSection() {
  const [step, setStep] = useState(0);

  const handleScreenClick = () => {
    setStep((prev) => (prev < 7 ? prev + 1 : prev));
  };


  useEffect(() => {
  let isThrottled = false;

  const handleScroll = (e) => {
    if (isThrottled) return;

    if (e.deltaY > 0) {
      // Scroll Down
      setStep((prev) => (prev < 7 ? prev + 1 : prev));
    } else {
      // Scroll Up
      setStep((prev) => (prev > 0 ? prev - 1 : prev));
    }

    isThrottled = true;

    setTimeout(() => {
      isThrottled = false;
    }, 900); 
  };

  window.addEventListener("wheel", handleScroll, { passive: true });

  return () => {
    window.removeEventListener("wheel", handleScroll);
  };
}, []);




  const isZoomed = step >= 1;
  const isDark = (step >= 3 && step < 5) || step === 7;

  return (
    <section
      onClick={handleScreenClick}
      className={`snap-y snap-mandatory relative w-full h-screen flex flex-col items-center justify-start overflow-hidden cursor-pointer select-none transition-colors duration-1000 ${
        isDark ? "bg-black" : "bg-white"
      }`}
    >
      {/* ── Title Wrapper ── */}
      <div
        className="transition-all ease-in-out z-0 relative"
        style={{
          transitionDuration: step >= 2 ? "800ms" : "1500ms",
          marginTop: isZoomed ? "-40px" : "20px",
          marginBottom: isZoomed ? "-80px" : "-175px",
          transform:
            step >= 2
              ? "translateY(-100vh)"
              : isZoomed
                ? "scale(0.5)"
                : "scale(0.9)",
          opacity: step >= 2 ? 0 : 1,
        }}
      >
        <img src={AtlasLogo} alt="Atlas Logo" />
        <div className="text-center">
          <span className="text-[100px] text-[#000000] font-light Roboto">
            All-in-one PC
          </span>
        </div>
      </div>

      {/* ── Monitor Wrapper ── */}
      <div
        className="relative w-full flex items-center justify-center z-10 transition-all duration-1000"
        style={{
          opacity: step === 7 ? 0 : 1,
          transform: step === 7 ? "scale(0.9)" : "scale(1)",
          visibility: step === 7 ? "hidden" : "visible",
        }}
      >
        <div
          className="relative transition-all duration-[1700ms] ease-in-out"
          style={{
            width: isZoomed ? "60%" : "100%",
            transform:
              step >= 2
                ? "translateX(-16%)"
                : isZoomed
                  ? "translateY(0px)"
                  : "translateY(50px)",
          }}
        >
          {/* ওয়েবক্যাম ইমেজ */}
          <div
            className="absolute left-1/2 transition-all duration-1000 ease-in-out"
            style={{
              top: "-23px",
              opacity: step === 6 ? 1 : 0,
              transform:
                step === 6
                  ? "translateX(-50%) translateY(0)"
                  : "translateX(-50%) translateY(20px)",
              zIndex: 0,
            }}
          >
            <img src={WebcamImage} alt="Webcam" className="h-auto" />
          </div>

          {/* মনিটর বডি */}
          <div
            className="relative w-full aspect-[14/9] overflow-hidden z-5"
            style={{ background: "transparent" }}
          >
            <img
              src={step === 6 ? MeetingMonitor : AtlasImage}
              alt="Monitor"
              className="w-full h-full object-cover transition-opacity duration-1000 relative z-10"
              style={{ opacity: isDark && step !== 7 ? 0 : 1 }}
            />

            <img
              src={BlackScreenPC}
              alt="Black PC"
              className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 z-20"
              style={{
                opacity: step >= 3 && step < 5 ? 1 : 0,
                pointerEvents: "none",
              }}
            />







{/* 
            <div
              className="absolute inset-0 flex items-center justify-center transition-all duration-[1200ms] ease-in-out z-30"
              style={{
                opacity: step === 3 ? 1 : 0,
                transform:
                  step === 3
                    ? "translateY(0) scale(1)"
                    : "translateY(50px) scale(0)",
                paddingBottom: "18%",
                pointerEvents: "none",
              }}
            >
              <img
                src={ProcessorImage}
                alt="Processor"
                className="w-[45%] h-auto object-contain"
              />
            </div>

            <div
              className="absolute inset-0 flex items-center justify-center transition-all duration-[1200ms] ease-in-out z-30"
              style={{
                opacity: step === 4 ? 1 : 0,
                transform:
                  step === 4
                    ? "translateY(0) scale(1)"
                    : "translateY(50px) scale(0)",
                paddingBottom: "18%",
                pointerEvents: "none",
              }}
            >
              <img
                src={GraphicsImage}
                alt="Graphics"
                className="w-[60%] h-auto object-contain"
              />
            </div> */}












<div
  className="absolute inset-0 flex items-center justify-center ease-in-out z-30"
  style={{
    transitionProperty: "all",
    transitionDuration: step === 3 ? "1200ms" : "0ms", 
    opacity: step === 3 ? 1 : 0,
    transform:
      step === 3
        ? "translateY(0) scale(1)"
        : "translateY(50px) scale(0)",
    paddingBottom: "18%",
    pointerEvents: "none",
  }}
>
  <img
    src={ProcessorImage}
    alt="Processor"
    className="w-[45%] h-auto object-contain"
  />
</div>

<div
  className="absolute inset-0 flex items-center justify-center ease-in-out z-30"
  style={{
    transitionProperty: "all",
    transitionDuration: step === 4 ? "1200ms" : "0ms",
    opacity: step === 4 ? 1 : 0,
    transform:
      step === 4
        ? "translateY(0) scale(1)"
        : "translateY(50px) scale(0)",
    paddingBottom: "18%",
    pointerEvents: "none",
  }}
>
  <img
    src={GraphicsImage}
    alt="Graphics"
    className="w-[60%] h-auto object-contain"
  />
</div>
























          </div>
        </div>
      </div>

      {/* ── Lifestyle Image (Step 7) ── */}
      <div
        className="absolute bottom-0 left-0 w-full transition-all duration-[1500ms] ease-in-out z-30 pointer-events-none"
        style={{
          transform: step === 7 ? "translateY(0)" : "translateY(100%)",
          opacity: step === 7 ? 1 : 0,
        }}
      >
        <img
          src={LifestyleImage}
          alt="Lifestyle"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* ── Text Scrolling Section ── */}
      <div className="absolute right-[14%] w-[330px] h-screen overflow-hidden z-20 pointer-events-none">
        <div
          className="items-center absolute inset-0 flex flex-col justify-center transition-all duration-[1500ms] ease-in-out"
          style={{
            opacity: step === 2 ? 1 : 0,
            transform:
              step >= 3
                ? "translateY(-100%)"
                : step === 2
                  ? "translateY(-5%)"
                  : "translateY(100%)",
          }}
        >
          <h2 className="text-[115px] font-extrabold bg-gradient-to-b from-[#ABABAB] to-[#303030] bg-clip-text text-transparent mb-2 leading-[107.9%] Roboto">
            24"
          </h2>
          <h4 className="Roboto text-[30px] leading-[28.7px]">FHD Display</h4>
          <div className="flex md:flex-col gap-7 items-center text-center mt-9">
            <div className="flex md:flex-col gap-7 items-center text-center mt-">
              <div className="flex md:flex-col items-center ">
                <img className="" src={Cercle01} alt="" />
                <p className="text-2xl text-[#4A4A4A] font-semibold">1000:1</p>
                <p className="text-[16px] text-[#3F3F3F] ">Contrast Ratio</p>
              </div>
              <div className="flex md:flex-col items-center">
                <img className="" src={Cercle02} alt="" />
                <p className="text-2xl text-[#4A4A4A] font-semibold">
                  95% sRGB
                </p>
                <p className="text-[16px] text-[#3F3F3F] ">Color Gamut</p>
              </div>
              <div className="flex md:flex-col items-center">
                <img className="" src={Cercle03} alt="" />
                <p className="text-2xl text-[#4A4A4A] font-semibold">
                  1920×1080 px
                </p>
                <p className="text-[16px] text-[#3F3F3F] ">Resolution</p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute inset-0 flex flex-col justify-center transition-all duration-[1500ms] ease-in-out"
          style={{
            opacity: step === 3 ? 1 : 0,
            transform:
              step >= 4
                ? "translateY(-100%)"
                : step === 3
                  ? "translateY(4%)"
                  : "translateY(100%)",
          }}
        >
          <h2 className="text-[40px] font-extrabold Roboto leading-[35px] font-bold bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent mb-4 ">
            Ryzen 5 3500U
          </h2>

          <div className="flex md:flex-col gap-6 items-center text-center mt-8">
            <div className="flex md:flex-col items-center ">
              <img className="" src={Cores} alt="" />
              <p className="mt-2.5 text-2xl leading-[35px] Roboto bg-gradient-to-t from-[#717171] to-[#EAEAEA] bg-clip-text text-transparent font-extrabold">
                Cores & Threads
              </p>
              <p className="text-[19px] text-[#ffffff] Roboto mt-1.5">
                AMD Ryzen™ 5 3500U features 4 cores and 4 threads for robust
                performance.
              </p>
            </div>
            <div className="flex md:flex-col items-center">
              <img className="" src={Clock} alt="" />
              <p className="mt-2.5 text-2xl leading-[35px] Roboto bg-gradient-to-t from-[#717171] to-[#EAEAEA] bg-clip-text text-transparent font-extrabold">
                Max. Boost Clock
              </p>
              <p className="text-[19px] text-[#ffffff] Roboto mt-1.5">
                The AMD Ryzen™ 5 3500U delivers a clock speed of up to 3.7 GHz
                for demanding multitasking.
              </p>
            </div>
            <div className="flex md:flex-col items-center">
              <img className="" src={Cache} alt="" />
              <p className="mt-2.5 text-2xl leading-[35px] Roboto bg-gradient-to-t from-[#717171] to-[#EAEAEA] bg-clip-text text-transparent font-extrabold">
                Cache Memory
              </p>
              <p className="text-[19px] text-[#ffffff] Roboto mt-1.5">
                The AMD Ryzen™ 5 3500U features 2 MB L2 and 4 MB L3 cache,
                improving data access, responsiveness, and overall performance.
              </p>
            </div>
          </div>
        </div>

        <div
          className="absolute inset-0 flex flex-col justify-center transition-all duration-[1500ms] ease-in-out items-center text-center"
          style={{
            opacity: step === 4 ? 1 : 0,
            transform:
              step >= 5
                ? "translateY(100%)"
                : step === 4
                  ? "translateY(-5%)"
                  : "translateY(100%)",
          }}
        >
          <h2 className="text-[40px] font-extrabold Roboto leading-[35px] font-bold bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent mb-4 ">
            Graphics Core
          </h2>
          <p className="text-[19px] text-[#ffffff] Roboto mt-1.5">
            The AMD Ryzen™ 5 3500U processor features integrated Radeon™ Vega 8
            Graphics for enhanced visual performance.
          </p>
        </div>

        <div
          className="absolute inset-0 flex flex-col justify-center transition-all duration-[1500ms] ease-in-out"
          style={{
            opacity: step === 6 ? 1 : 0,
            transform:
              step >= 7
                ? "translateY(-100%)"
                : step === 6
                  ? "translateY(-5%)"
                  : "translateY(100%)",
          }}
        >
          <h2 className="Roboto font-extrabold text-[40px] leading-[35.5px] bg-gradient-to-b from-[#BDBDBD] to-[#676767] bg-clip-text text-transparent mb-8">
            5 MP HD Webcam
          </h2>
          <p className="Roboto  text-[19px] text-[#000000] text-center">
           Retractable push-pull camera hides when not in use, giving you full control, added security, and peace of mind.
          </p>
        </div>
      </div>
    </section>
  );
}
