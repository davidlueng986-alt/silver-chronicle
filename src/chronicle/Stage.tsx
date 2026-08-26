import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { A, PRELOAD, preload } from "./assets";
import "./chronicle.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Stage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const camRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    PRELOAD.forEach(preload);
  }, []);

  useGSAP(
    () => {
      const track = trackRef.current;
      const cam = camRef.current;
      if (!track || !cam) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.set(".sc-macro", { opacity: 0 });
      gsap.set(".sc-history", { opacity: 0, xPercent: 0 });
      gsap.set(".sc-ribbon", { opacity: 0, xPercent: 0, yPercent: 0 });
      gsap.set(".sc-uw", { opacity: 0 });
      gsap.set(".sc-table", { opacity: 0 });
      gsap.set(".sc-fish", { opacity: 0 });
      gsap.set(".sc-steam", { opacity: 0, y: 18 });
      gsap.set(".sc-copy .line", { opacity: 0 });
      gsap.set(".sc-cta", { opacity: 0, y: 10 });
      gsap.set(".sc-silverbar", { opacity: 0, scaleX: 0.08 });
      gsap.set(".sc-tag", { opacity: 0 });
      gsap.set(".sc-drop-glow", { opacity: 0.85 });
      gsap.set(".sc-drop", { xPercent: -50, yPercent: -10, scale: 0.82, opacity: 1 });

      let last = 0;
      const steamLoop = gsap.to(".sc-steam", {
        y: -14,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true,
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: reduced ? true : 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (ctaRef.current) {
              ctaRef.current.classList.toggle("is-on", p > 0.9);
              ctaRef.current.style.pointerEvents = p > 0.9 ? "auto" : "none";
            }
            if (p > 0.84) steamLoop.play();
            else steamLoop.pause();
            if (!reduced && self.direction === 1) {
              if (last < 0.66 && p >= 0.66) {
                gsap.fromTo(cam, { x: 5 }, { x: 0, duration: 0.11, ease: "power2.out" });
              }
              if (last < 0.76 && p >= 0.76) {
                gsap.fromTo(cam, { x: -4, y: 2 }, { x: 0, y: 0, duration: 0.13, ease: "power2.out" });
              }
            }
            last = p;
          },
        },
      });

      tl.fromTo(
        ".sc-drop",
        { xPercent: -50, yPercent: -10, scale: 0.82, opacity: 1 },
        { xPercent: -50, yPercent: 8, scale: 1.08, duration: 1.2, ease: "power3.in" },
        0,
      );
      tl.fromTo(".sc-drop-glow", { yPercent: -40, opacity: 0.7 }, { yPercent: 8, opacity: 1, duration: 1.2, ease: "power3.in" }, 0);
      tl.fromTo(".sc-gauge-fill", { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: "power3.in" }, 0);
      tl.fromTo(
        cam,
        { scale: 1 },
        { scale: 6.6, duration: 0.42, ease: "power4.in", transformOrigin: "50% 52%" },
        1.16,
      );
      tl.to(".sc-macro", { opacity: 1, duration: 0.2 }, 1.34);
      tl.to(".sc-drop", { opacity: 0, duration: 0.14 }, 1.4);
      tl.to(".sc-drop-glow", { opacity: 0, duration: 0.14 }, 1.4);
      tl.to(".sc-gauge", { opacity: 0, duration: 0.18 }, 1.36);
      tl.to(".line-title", { opacity: 1, duration: 0.28 }, 1.56);
      tl.to(".line-a", { opacity: 1, duration: 0.28 }, 1.68);
      tl.to({}, { duration: 0.48 });

      tl.to(".line-title", { opacity: 0, duration: 0.18 }, 2.2);
      tl.to(".line-a", { opacity: 0, duration: 0.18 }, 2.2);
      tl.to(
        cam,
        {
          scale: 1.06,
          xPercent: -8,
          duration: 1.2,
          ease: "power3.out",
          transformOrigin: "22% 48%",
        },
        2.2,
      );
      tl.to(".sc-macro", { opacity: 0, duration: 0.32 }, 2.28);
      tl.to(".sc-history", { opacity: 1, duration: 0.32 }, 2.3);
      tl.to(".sc-ribbon", { opacity: 0.7, duration: 0.4 }, 2.4);
      tl.to(".line-b", { opacity: 1, duration: 0.3 }, 2.75);
      tl.to(".sc-history", { xPercent: -42, duration: 2.3, ease: "none" }, 3.1);
      tl.to(".sc-ribbon", { xPercent: 28, yPercent: 4, duration: 2.3, ease: "none" }, 3.1);
      tl.to(".line-b", { opacity: 0, duration: 0.2 }, 5.2);

      tl.to(
        ".sc-ribbon",
        { yPercent: 78, scaleY: 0.22, scaleX: 1.4, opacity: 0, duration: 0.55, ease: "power2.inOut" },
        5.45,
      );
      tl.to(".sc-silverbar", { opacity: 1, scaleX: 1, duration: 0.55, ease: "power2.out" }, 5.5);
      tl.to(".sc-uw", { opacity: 1, duration: 0.45 }, 5.55);
      tl.to(".sc-history", { opacity: 0, duration: 0.4 }, 5.6);
      tl.to(cam, { scale: 1.02, xPercent: 0, duration: 0.5, ease: "power2.out" }, 5.55);

      tl.to(".fish-small", { opacity: 1, duration: 0.25 }, 6.1);
      tl.to(".line-c", { opacity: 1, duration: 0.25 }, 6.15);
      tl.to(".tag-bio", { opacity: 1, duration: 0.25 }, 6.15);
      tl.fromTo(
        ".fish-small .hg",
        { clipPath: "inset(100% 0 0 0)" },
        { clipPath: "inset(0% 0 0 0)", duration: 0.95, ease: "none" },
        6.2,
      );
      tl.to(".fish-small", { xPercent: 6, duration: 0.95 }, 6.2);

      tl.to(".fish-small", { opacity: 0, duration: 0.16 }, 7.2);
      tl.to(".fish-mid", { opacity: 1, duration: 0.16 }, 7.22);
      tl.set(".fish-mid .hg", { clipPath: "inset(65% 0 0 0)" }, 7.24);
      tl.to(".fish-mid .hg", { clipPath: "inset(25% 0 0 0)", duration: 0.9, ease: "none" }, 7.32);
      tl.to(".fish-mid", { xPercent: 4, duration: 0.9 }, 7.32);
      tl.to(".line-c", { opacity: 0, duration: 0.18 }, 8.12);
      tl.to(".tag-bio", { opacity: 0, duration: 0.18 }, 8.12);
      tl.to(".line-d", { opacity: 1, duration: 0.25 }, 8.16);
      tl.to(".tag-mag", { opacity: 1, duration: 0.25 }, 8.16);

      tl.to(".fish-mid", { opacity: 0, duration: 0.16 }, 8.28);
      tl.to(".fish-giant", { opacity: 1, duration: 0.16 }, 8.3);
      tl.set(".fish-giant .hg", { clipPath: "inset(25% 0 0 0)" }, 8.32);
      tl.to(".fish-giant .hg", { clipPath: "inset(0% 0 0 0)", duration: 0.7, ease: "none" }, 8.36);
      tl.to(".fish-giant", { scale: 1.04, duration: 0.7, transformOrigin: "55% 52%" }, 8.36);
      tl.to({}, { duration: 0.28 });

      tl.to(".fish-giant img:not(.hg)", { opacity: 0, duration: 0.45 }, 9.25);
      tl.to(".sc-uw", { opacity: 0, duration: 0.5, ease: "power1.inOut" }, 9.25);
      tl.to(".sc-table", { opacity: 1, duration: 0.5, ease: "power1.inOut" }, 9.25);
      tl.to(".fish-giant", { filter: "brightness(1.18)", duration: 0.5 }, 9.25);
      tl.to(".sc-steam", { opacity: 0.7, y: 0, duration: 0.6, ease: "power1.out" }, 9.45);
      tl.to(".line-d", { opacity: 0, duration: 0.2 }, 9.5);
      tl.to(".tag-mag", { opacity: 0, duration: 0.2 }, 9.5);
      tl.to(".line-e", { opacity: 1, duration: 0.3 }, 9.75);
      tl.to(".line-e", { opacity: 0, duration: 0.2 }, 10.15);
      tl.to(".sc-cta", { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 10.2);
      tl.to(".sc-hint", { opacity: 0, duration: 0.2 }, 9.25);

      const refresh = () => ScrollTrigger.refresh();
      const imgs = track.querySelectorAll("img");
      imgs.forEach((img) => {
        if (img.complete) return;
        img.addEventListener("load", refresh, { once: true });
      });
      requestAnimationFrame(refresh);

      return () => {
        steamLoop.kill();
        tl.kill();
      };
    },
    { scope: trackRef },
  );

  return (
    <div className="sc-track" ref={trackRef}>
      <div className="sc-pin">
        <div className="sc-well">
          <div className="sc-cam" ref={camRef}>
            <div className="sc-void" />
            <div className="sc-macro">
              <img src={A.macro} alt="" draggable={false} />
            </div>
            <div className="sc-history">
              <img src={A.history} alt="" draggable={false} />
            </div>
            <img className="sc-ribbon" src={A.ribbon} alt="" draggable={false} />
            <div className="sc-uw">
              <img src={A.uw} alt="" draggable={false} />
            </div>
            <div className="sc-fish is-small fish-small">
              <img src={A.fishSmall} alt="" draggable={false} />
              <img className="hg" src={A.fishSmallHg} alt="" draggable={false} />
            </div>
            <div className="sc-fish is-mid fish-mid">
              <img src={A.fishMid} alt="" draggable={false} />
              <img className="hg" src={A.fishMidHg} alt="" draggable={false} />
            </div>
            <div className="sc-fish is-giant fish-giant">
              <img src={A.fishGiant} alt="" draggable={false} />
              <img className="hg" src={A.fishGiantHg} alt="" draggable={false} />
            </div>
            <div className="sc-table">
              <img src={A.table} alt="" draggable={false} />
            </div>
            <div className="sc-steam">
              <img src={A.steam} alt="" draggable={false} />
            </div>
            <div className="sc-drop-glow" />
            <img className="sc-drop" src={A.drop} alt="" draggable={false} />
          </div>
        </div>
        <div className="sc-stipple" />
        <div className="sc-grain" />
        <div className="sc-gauge" aria-hidden>
          <div className="sc-gauge-fill" />
        </div>
        <div className="sc-silverbar" />
        <div className="sc-tag tag-bio">Bioaccumulation</div>
        <div className="sc-tag tag-mag">Biomagnification</div>
        <div className="sc-copy">
          <span className="line line-title">Silver Chronicle</span>
          <span className="line line-a">A coveted element of antiquity. An indelible toxin of nature.</span>
          <span className="line line-b">
            Across centuries of civilization, humanity unleashed a stream that nature cannot erase.
          </span>
          <span className="line line-c">Bioaccumulation concentrates the toxin over time.</span>
          <span className="line line-d">Biomagnification multiplies it across the food chain.</span>
          <span className="line line-e">
            Cooked to perfection. Still 100% mercury. Heat cannot break the heavy metal bond.
          </span>
        </div>
        <button ref={ctaRef} className="sc-cta" type="button">
          Explore how mercury affects human health ↓
        </button>
        <div className="sc-hint">Scroll</div>
      </div>
    </div>
  );
}
