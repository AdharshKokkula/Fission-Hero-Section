import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HeroSection = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const statsRef = useRef([]);
  const lineRef = useRef(null);
  const backgroundRef = useRef(null);
  const masterTimelineRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const isPointerInRef = useRef(false);
  const rafRef = useRef(0);

  const slides = [
    {
      titleTop: "WE TURN INSPIRATION INTO",
      titleAccent: "MASTERPIECE",
      subtitle:
        "By summoning the infinite prowess of ingenuity and passion, we transform ideas into extraordinary works of art.",
    },
    {
      titleTop: "RISING TECH",
      titleAccent: "CONGLOMERATE",
      subtitle:
        "The ultimate nexus of supreme subsidiaries with a single aim to unleash efficiency and automation upon businesses worldwide.",
    },
    {
      titleTop: "PROVIDING EMPLOYMENT TO",
      titleAccent: "1 MILLION PEOPLE",
      subtitle:
        "Our singular purpose is to create employment for 1 million people while positively impacting the country's economy and people's lives.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const currentIndexRef = useRef(0);

  const transitionTo = (nextIndex) => {
    if (isTransitioning || !isInitialized) return;
    setIsTransitioning(true);

    const resolved = (nextIndex + slides.length) % slides.length;
    const elements = [titleRef.current, subtitleRef.current];

    // Create a smooth transition timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setIsTransitioning(false);
        setCurrentIndex(resolved);
        currentIndexRef.current = resolved;
        updateScrollIndicator(resolved);
      },
    });

    // Phase 1: Fade out current content
    tl.to(elements, {
      y: -15,
      opacity: 0,
      duration: 0.4,
      ease: "power2.inOut",
      stagger: 0.03,
    })
      .to(
        lineRef.current,
        {
          scaleX: 0,
          duration: 0.4,
          ease: "power2.inOut",
        },
        "<0.1"
      )

      // Phase 2: Update content (instant)
      .add(() => {
        setCurrentIndex(resolved);
        currentIndexRef.current = resolved;
      })

      // Phase 3: Fade in new content
      .fromTo(
        elements,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.05,
        }
      )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.4"
      );
  };

  // Initialize animations and set up master timeline
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Kill any existing timelines
    if (masterTimelineRef.current) {
      masterTimelineRef.current.kill();
    }
    if (scrollTriggerRef.current) {
      scrollTriggerRef.current.kill();
    }

    // Create master timeline for coordinated animations
    const masterTl = gsap.timeline({
      onComplete: () => setIsInitialized(true),
    });

    // Set initial states
    gsap.set(
      [
        titleRef.current,
        subtitleRef.current,
        buttonsRef.current,
        lineRef.current,
      ],
      {
        opacity: 0,
        y: 30,
      }
    );
    gsap.set(backgroundRef.current, { opacity: 0 });
    gsap.set(statsRef.current, { opacity: 0, y: 20 });
    gsap.set(indicatorRef.current, { opacity: 0, x: 30 });
    gsap.set(indicatorDotsRef.current, { scale: 0.8, opacity: 0.6 });
    gsap.set(indicatorLinesRef.current, { scaleY: 0 });

    // Background fade in
    masterTl.to(backgroundRef.current, {
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
    });

    // Text animations with proper sequencing
    masterTl
      .to(
        titleRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          ease: "power3.out",
        },
        "-=1.2"
      )
      .to(
        subtitleRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.7"
      )
      .to(
        buttonsRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.5"
      )
      .to(
        lineRef.current,
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power2.out",
        },
        "-=0.4"
      )
      .to(
        statsRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.3"
      )
      .to(
        indicatorRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.5"
      )
      .to(
        indicatorDotsRef.current,
        {
          scale: 1,
          opacity: 0.6,
          duration: 0.4,
          stagger: 0.1,
          ease: "back.out(1.7)",
        },
        "-=0.6"
      )
      .to(
        indicatorLinesRef.current,
        {
          scaleY: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.4"
      );

    // Store master timeline reference
    masterTimelineRef.current = masterTl;

    // Subtle background movement (continuous)
    gsap.to(backgroundRef.current, {
      backgroundPosition: "50% 60%",
      duration: 25,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      if (masterTimelineRef.current) {
        masterTimelineRef.current.kill();
      }
    };
  }, []);

  // Canvas-based dispersion effect and custom cursor
  useEffect(() => {
    const canvas = canvasRef.current;
    const cursorEl = cursorRef.current;
    const container = heroRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let lastTime = performance.now();

    const particles = [];
    const maxParticles = 140;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const spawnParticle = (x, y) => {
      if (particles.length >= maxParticles) {
        particles.shift();
      }
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.6 + Math.random() * 1.2;
      const life = 600 + Math.random() * 600; // ms
      const size = 2 + Math.random() * 3;
      // Palette aligned with hero
      const colors = [
        "rgba(234,179,8,0.25)", // yellow-500
        "rgba(251,191,36,0.20)", // amber-400
        "rgba(17,24,39,0.10)", // gray-900 subtle
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life,
        age: 0,
        size,
        color,
      });
    };

    const moveCursor = (x, y) => {
      if (!cursorEl) return;
      gsap.to(cursorEl, {
        x: x - 16,
        y: y - 16,
        duration: 0.15,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mousePosRef.current.x = x;
      mousePosRef.current.y = y;
      moveCursor(x, y);
      // Emit a few particles per move
      for (let i = 0; i < 5; i++) spawnParticle(x, y);
    };

    const onPointerEnter = () => {
      isPointerInRef.current = true;
      if (cursorEl) {
        gsap.to(cursorEl, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };
    const onPointerLeave = () => {
      isPointerInRef.current = false;
      if (cursorEl) {
        gsap.to(cursorEl, {
          autoAlpha: 0,
          scale: 0.8,
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerenter", onPointerEnter, {
      passive: true,
    });
    container.addEventListener("pointerleave", onPointerLeave, {
      passive: true,
    });

    const render = (now) => {
      const dt = Math.min(now - lastTime, 32);
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      // Draw particles with additive-ish compositing
      ctx.globalCompositeOperation = "lighter";
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) {
          particles.splice(i, 1);
          continue;
        }
        // Motion update with slight drag and upward drift
        p.vx *= 0.99;
        p.vy = p.vy * 0.99 - 0.004;
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);

        const t = 1 - p.age / p.life; // 1 -> 0
        const alpha = Math.max(0, Math.min(1, t));
        ctx.fillStyle = p.color.replace(/\d?\.\d+\)$/g, `${alpha})`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.5 + 0.5 * t), 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(render);
    };
    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointerleave", onPointerLeave);
      ro.disconnect();
    };
  }, []);

  // Scroll-triggered effects with proper coordination
  useEffect(() => {
    if (!isInitialized) return;

    gsap.registerPlugin(ScrollTrigger);
    const section = heroRef.current;
    if (!section) return;

    const endDistance = slides.length * 120; // Increased for smoother transitions

    // Create scroll trigger for slide advancement
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: `+=${endDistance}`,
      pin: true,
      scrub: 0.8, // Smoother scrub
      onEnter: () => setIsPaused(true),
      onEnterBack: () => setIsPaused(true),
      onLeave: () => setIsPaused(false),
      onLeaveBack: () => setIsPaused(false),
      onUpdate: (self) => {
        const progress = self.progress;
        const idx = Math.round(progress * (slides.length - 1));

        // Only transition if we're not already transitioning and index changed
        if (idx !== currentIndexRef.current && !isTransitioning) {
          transitionTo(idx);
        }
      },
    });

    // Subtle parallax effects that don't interfere with text transitions
    const bgParallax = gsap.to(backgroundRef.current, {
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: `+=${endDistance}`,
        scrub: 1.2,
      },
    });

    const contentParallax = gsap.to(
      [titleRef.current, subtitleRef.current, buttonsRef.current],
      {
        yPercent: -3,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${endDistance}`,
          scrub: 1.5,
        },
      }
    );

    // Store references for cleanup
    scrollTriggerRef.current = { trigger, bgParallax, contentParallax };

    return () => {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.trigger.kill();
        scrollTriggerRef.current.bgParallax.kill();
        scrollTriggerRef.current.contentParallax.kill();
      }
    };
  }, [isInitialized, isTransitioning]);

  // Autoplay with improved timing
  useEffect(() => {
    if (isPaused || !isInitialized || isTransitioning) return;

    const id = setInterval(() => {
      if (!isTransitioning) {
        transitionTo(currentIndex + 1);
      }
    }, 4000); // Increased interval for better user experience

    return () => clearInterval(id);
  }, [currentIndex, isPaused, isInitialized, isTransitioning]);

  // Initialize scroll indicator
  useEffect(() => {
    if (isInitialized) {
      updateScrollIndicator(currentIndex);
    }
  }, [isInitialized, currentIndex]);

  const stats = [
    { number: "500+", label: "Projects Delivered" },
    { number: "100+", label: "Happy Clients" },
    { number: "8+", label: "Years Experience" },
    { number: "24/7", label: "Support" },
  ];

  const handleButtonHover = (ref, isEntering) => {
    if (!ref.current) return;

    if (isEntering) {
      gsap.to(ref.current, {
        scale: 1.05,
        duration: 0.25,
        ease: "power2.out",
      });
    } else {
      gsap.to(ref.current, {
        scale: 1,
        duration: 0.25,
        ease: "power2.out",
      });
    }
  };

  // Update scroll indicator based on current slide
  const updateScrollIndicator = (activeIndex) => {
    if (!indicatorDotsRef.current.length) return;

    indicatorDotsRef.current.forEach((dot, index) => {
      if (dot) {
        if (index === activeIndex) {
          // Active dot
          gsap.to(dot, {
            scale: 3,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(dot.querySelector(".dot-inner"), {
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        } else {
          // Inactive dots
          gsap.to(dot, {
            scale: 2,
            opacity: 0.4,
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(dot.querySelector(".dot-inner"), {
            scale: 0.3,
            duration: 0.3,
            ease: "power2.out",
          });
        }
      }
    });
  };

  const primaryBtnRef = useRef(null);
  const secondaryBtnRef = useRef(null);
  const indicatorRef = useRef(null);
  const indicatorDotsRef = useRef([]);
  const indicatorLinesRef = useRef([]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-40 lg:cursor-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Clean Background */}
      <div
        ref={backgroundRef}
        className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 25%, rgba(251, 191, 36, 0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(0, 0, 0, 0.05) 0%, transparent 50%)",
          backgroundSize: "100% 100%",
          backgroundPosition: "50% 50%",
        }}
      />

      {/* Dispersion Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ mixBlendMode: "soft-light" }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
        {/* Carousel Title */}
        <div className="mb-8">
          <h1
            ref={titleRef}
            className="text-5xl sm:text-6xl lg:text-7xl font-light text-gray-900 leading-tight mb-6"
          >
            {slides[currentIndex].titleTop}
            <br />
            <span className="font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {slides[currentIndex].titleAccent}
            </span>
          </h1>
        </div>

        {/* Carousel Subtitle */}
        <p
          ref={subtitleRef}
          className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12 font-light"
        >
          {slides[currentIndex].subtitle}
        </p>

        {/* Animated Line */}
        <div className="flex justify-center mb-12">
          <div
            ref={lineRef}
            className="h-px w-24 bg-gradient-to-r from-transparent via-yellow-500 to-transparent transform origin-left"
          />
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-6 mb-16 select-none">
          <button
            aria-label="Previous slide"
            onClick={() => transitionTo(currentIndex - 1)}
            className="h-10 w-10 rounded-full border border-gray-300 text-gray-700 hover:text-black hover:border-black transition-colors duration-300 flex items-center justify-center"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => transitionTo(i)}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  i === currentIndex
                    ? "w-8 bg-yellow-500"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next slide"
            onClick={() => transitionTo(currentIndex + 1)}
            className="h-10 w-10 rounded-full border border-gray-300 text-gray-700 hover:text-black hover:border-black transition-colors duration-300 flex items-center justify-center"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        {/* Clean CTA Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-10"
        >
          <button
            ref={primaryBtnRef}
            onMouseEnter={() => handleButtonHover(primaryBtnRef, true)}
            onMouseLeave={() => handleButtonHover(primaryBtnRef, false)}
            className="px-12 py-4 bg-black text-white font-medium rounded-full hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start Your Project
          </button>

          <button
            ref={secondaryBtnRef}
            onMouseEnter={() => handleButtonHover(secondaryBtnRef, true)}
            onMouseLeave={() => handleButtonHover(secondaryBtnRef, false)}
            className="px-12 py-4 border-2 border-gray-300 text-gray-800 font-medium rounded-full hover:border-yellow-500 hover:text-yellow-600 transition-all duration-300"
          >
            View Portfolio
          </button>
        </div>

        {/* Clean Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={(el) => (statsRef.current[index] = el)}
              className="text-center group cursor-default"
            >
              <div className="text-3xl sm:text-4xl font-light text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors duration-300">
                {stat.number}
              </div>
              <div className="text-gray-600 text-sm font-medium uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={indicatorRef}
        className="fixed right-8 top-2/4 transform -translate-y-1/2 z-50 hidden lg:block"
      >
        <div className="flex flex-col items-center space-y-4">
          {slides.map((_, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Dot */}
              <button
                ref={(el) => (indicatorDotsRef.current[index] = el)}
                onClick={() => transitionTo(index)}
                className="relative w-4 h-4 rounded-full border-2 border-gray-300 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                aria-label={`Go to slide ${index + 1}`}
              >
                <div className="dot-inner absolute inset-1 rounded-full bg-yellow-500 transform scale-30 transition-transform duration-300"></div>
              </button>

              {/* Connecting Line (except for last dot) */}
              {index < slides.length - 1 && (
                <div
                  ref={(el) => (indicatorLinesRef.current[index] = el)}
                  className="w-0.5 h-8 bg-gradient-to-b from-gray-300 to-gray-200 mt-4 transform origin-top"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed z-[60] hidden lg:block"
        style={{
          width: 32,
          height: 32,
          borderRadius: 9999,
          mixBlendMode: "difference",
          background:
            "radial-gradient(circle at 50% 50%, rgba(250,204,21,0.9) 0%, rgba(250,204,21,0.6) 40%, rgba(250,204,21,0.0) 70%)",
          filter: "blur(0.2px)",
          transform: "translate3d(-9999px, -9999px, 0)",
        }}
      />
    </section>
  );
};

export default HeroSection;
