export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24"
      style={{ background: "#090f13" }}
    >
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Profile image with circular frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative">
              {/* Rotating dashed ring */}
              <div
                className="w-64 h-64 rounded-full animate-spin-slow"
                style={{
                  border: "2px dashed rgba(130,207,255,0.3)",
                }}
              />
              {/* Image container */}
              <div
                className="absolute inset-4 rounded-full p-2 overflow-hidden"
                style={{
                  border: "2px solid #00aeef",
                  boxShadow: "0 0 30px rgba(0,174,239,0.3)",
                }}
              >
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNCOYZyVz-z15d4YmHMOomk6bwP1Ee6dj2GNPG-uho_6c5N31XzW0lRWeDN5Fi0CeoSLdxn0G8KsRnJrJr2pddxsQwd2xV4bnV_TQGqVOL4rPEUFaTETuuBGHR-ZhN7bMo1Ls62yUFLSRQmrbqWoX48EYbC0rGLmfKh0aAdT9tRCoLFzZBRA9j8N7c98arKWkyJBYkFdapI050jl46AqVc7vtYkXatk9E-LWCdmHC7TwvmoZ4A0tt_iWxc_ZfcmF0bcJte8DE3FrI7"
                  alt="Profile Photo"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="lg:col-span-7">
            <div
              className="pl-6 space-y-6"
              style={{ borderLeft: "4px solid #00aeef" }}
            >
              {/* Section label */}
              <div
                className="text-xs font-medium tracking-widest uppercase mb-2"
                style={{ fontFamily: "var(--font-jetbrains)", color: "#00aeef" }}
              >
                &gt; WHO_AM_I.exe
              </div>

              <h2
                className="text-2xl lg:text-3xl font-semibold text-white"
                style={{ fontFamily: "var(--font-oxanium)" }}
              >
                SYSTEM ARCHITECT &amp; DEVELOPER
              </h2>

              <p
                className="text-base leading-relaxed"
                style={{ fontFamily: "var(--font-inter)", color: "#bdc8d1" }}
              >
                With over 3 years of specialized experience in Backend
                architecture using NestJS and TypeScript, complemented by 2
                years of Frontend craftsmanship, I bridge the gap between
                complex logic and seamless user experiences.
              </p>

              <p
                className="text-base leading-relaxed"
                style={{ fontFamily: "var(--font-inter)", color: "#bdc8d1" }}
              >
                My approach focuses on creating scalable, secure, and highly
                automated systems that don&apos;t just solve current problems but
                anticipate future growth. From AI-driven content automation to
                complex web scraping and competitive analysis tools, I build
                software that acts as a competitive advantage.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { value: "3+", label: "Years Backend" },
                  { value: "2+", label: "Years Frontend" },
                  { value: "10+", label: "Projects Built" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 text-center"
                    style={{
                      background: "rgba(37,43,47,0.5)",
                      border: "1px solid rgba(0,174,239,0.2)",
                    }}
                  >
                    <div
                      className="text-2xl font-bold"
                      style={{ fontFamily: "var(--font-oxanium)", color: "#00aeef" }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-xs tracking-widest mt-1"
                      style={{ fontFamily: "var(--font-jetbrains)", color: "#87929b" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
