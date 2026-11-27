import { useEffect, useRef, useState } from "react";
import bg from "../assets/page2_bg.png";
import airplaneImg from "../assets/page2_airplane.png";
import topImg from "../assets/page2_top.png";
import bottomImg from "../assets/page2_bottom.png";

const Page2 = () => {
  const pageRef = useRef(null);
  const airplaneRef = useRef(null);
  const bottomContainerRef = useRef(null);
  const houstonRef = useRef(null);
  const mumbaiRef = useRef(null);

  const ratioRef = useRef(0);
  const rafRef = useRef(null);
  const startPosRef = useRef(null);
  const endPosRef = useRef(null);

  const [inView, setInView] = useState(false);
  const [textVisible, setTextVisible] = useState(false);

  // ─────────────────────────────────────────────
  // SCROLL PROGRESS (for airplane movement)
  // ─────────────────────────────────────────────
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const findScroller = (el) => {
      let node = el.parentElement;
      while (node && node !== document.documentElement) {
        const oy = window.getComputedStyle(node).overflowY;
        if (oy === "scroll" || oy === "auto") return node;
        node = node.parentElement;
      }
      return window;
    };

    const scroller = findScroller(page);

    const onScroll = () => {
      const rect = page.getBoundingClientRect();
      const vh = window.innerHeight;

      const START_TRIGGER = 0.6;
      const END_TRIGGER = -0.2;

      const progress =
        (START_TRIGGER * vh - rect.top) / ((START_TRIGGER - END_TRIGGER) * vh);

      ratioRef.current = Math.max(0, Math.min(1, progress));

      // Reveal text when scrolled into view, hide again when out
      const scrolled = (vh - rect.top) / vh;
      setTextVisible(scrolled >= 0.9 && scrolled < 2);
    };

    onScroll();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, []);

  // ─────────────────────────────────────────────
  // CACHE POSITIONS AFTER IMAGES LOAD
  // ─────────────────────────────────────────────
  useEffect(() => {
    if (!inView) return;

    const t = setTimeout(() => {
      const page = pageRef.current;
      const houston = houstonRef.current;
      const mumbai = mumbaiRef.current;
      const airplane = airplaneRef.current;

      if (!page || !houston || !mumbai || !airplane) return;

      const pageRect = page.getBoundingClientRect();
      const hRect = houston.getBoundingClientRect();
      const mRect = mumbai.getBoundingClientRect();

      const planeW = airplane.offsetWidth;
      const planeH = airplane.offsetHeight;

      startPosRef.current = {
        x: hRect.left - pageRect.left + hRect.width / 2 - planeW / 2,
        y: hRect.top - pageRect.top + hRect.height / 2 - planeH / 2,
      };

      endPosRef.current = {
        x: mRect.left - pageRect.left + mRect.width / 2 - planeW / 2,
        y: mRect.top - pageRect.top + mRect.height / 2 - planeH / 2,
      };
    }, 2100);

    return () => clearTimeout(t);
  }, [inView]);

  // ─────────────────────────────────────────────
  // AIRPLANE MOVEMENT (SCROLL BASED)
  // ─────────────────────────────────────────────
  useEffect(() => {
    const loop = () => {
      const progress = ratioRef.current;
      const airplane = airplaneRef.current;

      if (airplane) {
        const sp = startPosRef.current;
        const ep = endPosRef.current;

        if (sp && ep && progress > 0) {
          const x = sp.x + (ep.x - sp.x) * progress;
          const y = sp.y + (ep.y - sp.y) * progress;
          const angle =
            (Math.atan2(ep.y - sp.y, ep.x - sp.x) * 180) / Math.PI + 300;
          airplane.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg)`;
          airplane.style.opacity = "1";
        } else {
          airplane.style.opacity = "0";
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // ─────────────────────────────────────────────
  // INTERSECTION OBSERVER
  // ─────────────────────────────────────────────
  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const slideStyle = (axis, off) => ({
    transform: inView ? "translate(0,0)" : `translate${axis}(${off})`,
    transition: "transform 1s cubic-bezier(0.16,1,0.3,1)",
  });

  const textLineStyle = (delay) => ({
    transform: textVisible ? "translateY(0)" : "translateY(-30px)",
    opacity: textVisible ? 1 : 0,
    transition: `transform 0.7s ease ${delay}s, opacity 0.7s ease ${delay}s`,
  });

  return (
    <div ref={pageRef} className="relative w-full h-dvh overflow-hidden">

      <img src={bg} className="absolute inset-0 w-full h-full object-cover" />

      <div className="absolute -top-6 left-0 w-full z-20" style={slideStyle("Y", "-110%")}>
        <img src={topImg} className="w-full object-cover object-top" style={{ height: '30vh' }} />
        <p ref={houstonRef} className="absolute left-10 text-[#871313]">HOUSTON</p>
      </div>

      {/* Save the Date — hidden until 40% scrolled */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[42%] w-[78%] flex flex-col items-center z-20">
        <p
          className="font-cormorant text-[1.9rem] tracking-[0.15em] text-[#871313] mt-2"
          style={textLineStyle(0.2)}
        >
          7th June 2026
        </p>
      </div>

      <div
        ref={bottomContainerRef}
        className="absolute bottom-0 left-0 w-full z-20 overflow-hidden"
        style={{
          height: "38%",
          transform: inView ? "translateY(0)" : "translateY(110%)",
          transition: "transform 1s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <img src={bottomImg} className="absolute -bottom-10 -left-50 max-w-2xl" />
        <p ref={mumbaiRef} className="absolute top-14 right-8 text-[#871313]">MUMBAI</p>
      </div>

      <img
        ref={airplaneRef}
        src={airplaneImg}
        className="absolute z-30 w-20 object-contain"
        style={{ left: 0, top: 0, opacity: 0 }}
      />
    </div>
  );
};

export default Page2;
