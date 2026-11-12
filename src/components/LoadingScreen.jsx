import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import unicornIcon from "../assets/unicorn.png";

export default function LoadingScreen({ onComplete }) {
  const el = useRef(null);
  const barFillRef = useRef(null);

  useGSAP(
    () => {
      gsap
        .timeline()
        .to(barFillRef.current, {
          width: "100%",
          duration: 1.0,
          ease: "power2.inOut",
        })
        .to(el.current, {
          yPercent: -100,
          duration: 0.7,
          ease: "power3.inOut",
          onComplete,
        });
    },
    { scope: el }
  );

  return (
    <div
      ref={el}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#0a0c0d",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
      }}
    >
      <img
        src={unicornIcon}
        alt="Stallion"
        style={{
          width: 60,
          height: 60,
          filter: "drop-shadow(0 0 20px rgba(186,252,12,0.6))",
        }}
      />

      <div style={{ textAlign: "center", letterSpacing: "0.12em" }}>
        <div
          style={{
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "clamp(1.2rem, 4vw, 1.8rem)",
          }}
        >
          STALLION
        </div>
        <div
          style={{
            color: "#bafc0c",
            fontWeight: 700,
            fontSize: "clamp(1.2rem, 4vw, 1.8rem)",
          }}
        >
          ADVERTISING
        </div>
      </div>

      <div
        style={{
          width: 240,
          height: 2,
          backgroundColor: "rgba(255,255,255,0.1)",
          borderRadius: 1,
        }}
      >
        <div
          ref={barFillRef}
          style={{
            width: 0,
            height: "100%",
            background: "linear-gradient(to right, #65891c, #bafc0c)",
            borderRadius: 1,
          }}
        />
      </div>
    </div>
  );
}
