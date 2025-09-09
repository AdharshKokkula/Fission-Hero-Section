import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const menuItemsRef = useRef([]);
  const lineRef = useRef(null);

  useEffect(() => {
    // Professional entrance animation
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    );

    gsap.fromTo(
      logoRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 1, ease: "power2.out", delay: 0.3 }
    );

    gsap.fromTo(
      menuItemsRef.current,
      { opacity: 0, y: -20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.6,
      }
    );

    // Animated underline
    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.5, ease: "power2.out", delay: 1 }
    );

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = ["Home", "About", "Services", "Portfolio", "Contact"];

  const handleMenuHover = (index, isEntering) => {
    const item = menuItemsRef.current[index];
    if (isEntering) {
      gsap.to(item, { y: -2, duration: 0.3, ease: "power2.out", scale: 1.5 });
    } else {
      gsap.to(item, { y: 0, duration: 0.3, ease: "power2.out", scale: 0.95 });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled ? "bg-white/95 backdrop-blur-xl shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Clean Logo */}
          <div ref={logoRef} className="flex-shrink-0">
            <h1
              className={`text-2xl font-light tracking-wide transition-all duration-500 ${
                isScrolled ? "text-black" : "text-white"
              }`}
            >
              <span className="font-bold text-yellow-500">Fission</span>
            </h1>
          </div>

          {/* Clean Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-12">
              {menuItems.map((item, index) => (
                <a
                  key={item}
                  ref={(el) => (menuItemsRef.current[index] = el)}
                  href={`#${item.toLowerCase()}`}
                  onMouseEnter={() => handleMenuHover(index, true)}
                  onMouseLeave={() => handleMenuHover(index, false)}
                  className={`relative text-sm font-medium tracking-wide transition-all duration-300 ${
                    isScrolled
                      ? "text-gray-800 hover:text-yellow-500"
                      : "text-gray hover:text-yellow-400"
                  }`}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          </div>

          {/* Clean Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 transition-colors duration-300 ${
                isScrolled ? "text-gray-800" : "text-yellow-500"
              }`}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Animated line */}
        <div
          ref={lineRef}
          className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent transform origin-left"
        />

        {/* Clean Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl mt-4 rounded-lg shadow-xl border border-gray-100">
            <div className="px-6 py-4 space-y-3">
              {menuItems.map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-800 hover:text-yellow-500 transition-colors duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
