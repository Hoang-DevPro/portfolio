"use client";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, #181842 0%, #0f1418 50%, rgba(0,174,239,0.2) 100%)",
        }}
      />

      <div className="max-w-[1280px] mx-auto px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left: Text content */}
        <div className="space-y-6 animate-fade-in-up">
          {/* Status badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
            style={{
              background: "rgba(130,207,255,0.1)",
              border: "1px solid rgba(130,207,255,0.2)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "#00aeef" }}
            />
            <span
              className="text-xs tracking-widest font-medium"
              style={{ fontFamily: "var(--font-jetbrains)", color: "#00aeef" }}
            >
              AVAILABLE FOR WORK
            </span>
          </div>

          {/* Name */}
          <h1
            className="text-5xl lg:text-7xl font-bold leading-tight text-white"
            style={{ fontFamily: "var(--font-oxanium)", letterSpacing: "-0.02em" }}
          >
            VO NGUYEN HOANG
          </h1>

          {/* Title */}
          <h2
            className="text-2xl lg:text-3xl font-semibold"
            style={{ fontFamily: "var(--font-oxanium)", color: "#00aeef" }}
          >
            FULLSTACK DEVELOPER
          </h2>

          {/* Description */}
          <p
            className="text-base leading-relaxed max-w-xl"
            style={{ fontFamily: "var(--font-inter)", color: "#bdc8d1" }}
          >
            &ldquo;The Best Solution for Growing Your Business&rdquo;. Architecting
            high-performance digital ecosystems with technical precision.
          </p>

          {/* CTA button */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3 font-bold uppercase tracking-widest text-xs transition-all duration-200 hover:brightness-110"
              style={{
                fontFamily: "var(--font-jetbrains)",
                background: "#00aeef",
                color: "#00344b",
              }}
            >
              View My Work
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3 font-bold uppercase tracking-widest text-xs transition-all duration-200"
              style={{
                fontFamily: "var(--font-jetbrains)",
                border: "1px solid rgba(0,174,239,0.4)",
                color: "#82cfff",
                background: "transparent",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "rgba(130,207,255,0.1)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "transparent")
              }
            >
              Contact Me
            </a>
          </div>

          {/* Contact info */}
          <div
            className="flex flex-col gap-2 pt-8 pl-6"
            style={{ borderLeft: "2px solid rgba(130,207,255,0.3)" }}
          >
            <div className="flex items-center gap-3" style={{ color: "#bdc8d1" }}>
              <span className="material-symbols-outlined" style={{ color: "#00aeef", fontSize: "20px" }}>
                call
              </span>
              <span
                className="text-xs tracking-widest"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                0859458206
              </span>
            </div>
            <div className="flex items-center gap-3" style={{ color: "#bdc8d1" }}>
              <span className="material-symbols-outlined" style={{ color: "#00aeef", fontSize: "20px" }}>
                mail
              </span>
              <span
                className="text-xs tracking-widest"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                trishoang2309@gmail.com
              </span>
            </div>
          </div>
        </div>

        {/* Right: Profile image */}
        <div className="relative flex justify-center items-center">
          <div className="relative w-80 h-96 lg:w-[450px] lg:h-[550px]">
            {/* Decorative corner brackets */}
            <div
              className="absolute -top-6 -left-6 w-24 h-24"
              style={{
                borderTop: "4px solid #00aeef",
                borderLeft: "4px solid #00aeef",
              }}
            />
            <div
              className="absolute -bottom-6 -right-6 w-24 h-24"
              style={{
                borderBottom: "4px solid #00aeef",
                borderRight: "4px solid #00aeef",
              }}
            />

            {/* Image container */}
            <div
              className="w-full h-full overflow-hidden scanline-container"
              style={{ background: "#252b2f" }}
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqbdcluDZDfufVtCXu6pGpbNWniFSRtD9R_pBedP_vYTzTRj8qsCCrkL1utuhxXpVp25GcE3_dy76hQ4tR2Abaay7Ua2ZDHe6GDrNonYoEM7dDpwEAPTHxq_H1r_PJpfqsZeKD7WPwphyZE24rDHYY1njHQgM1fAuGiYKPlvJXIbTU_b1g_xSSCYss5E9xo2VNnseo1NLkwiKFYEIzKhLKJSOqHcCOIKECgn9nz729NP7K6BKO6EaupoHQ5jMvQwP2R5TSz3YXTu-R"
                alt="VO NGUYEN HOANG"
                className="w-full h-full object-cover transition-all duration-700"
                style={{
                  filter: "grayscale(100%)",
                  opacity: 0.8,
                  transform: "scale(1.1)",
                }}
                onMouseEnter={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  img.style.filter = "grayscale(0%)";
                  img.style.opacity = "1";
                  img.style.transform = "scale(1)";
                }}
                onMouseLeave={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  img.style.filter = "grayscale(100%)";
                  img.style.opacity = "0.8";
                  img.style.transform = "scale(1.1)";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
