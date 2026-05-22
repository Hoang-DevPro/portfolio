export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{ background: "#090f13" }}
    >
      {/* Abstract glow decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full -z-10"
        style={{
          background: "rgba(0,174,239,0.05)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full -z-10"
        style={{
          background: "rgba(130,207,255,0.05)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        <div
          className="max-w-3xl mx-auto p-8 md:p-12 glow-border text-center"
          style={{ background: "#1b2024" }}
        >
          {/* Icon */}
          <span
            className="material-symbols-outlined mb-6 block"
            style={{ color: "#00aeef", fontSize: "64px" }}
          >
            sensors
          </span>

          {/* Label */}
          <div
            className="text-xs font-medium tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-jetbrains)", color: "#00aeef" }}
          >
            &gt; ESTABLISH_CONNECTION
          </div>

          {/* Heading */}
          <h2
            className="text-2xl lg:text-3xl font-semibold text-white mb-4"
            style={{ fontFamily: "var(--font-oxanium)" }}
          >
            INITIATE CONNECTION
          </h2>

          {/* Description */}
          <p
            className="text-base leading-relaxed mb-10 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-inter)", color: "#bdc8d1" }}
          >
            Ready to architect the next breakthrough for your business? My
            systems are online and awaiting your signal.
          </p>

          {/* Contact info grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div
              className="p-6 text-left"
              style={{
                background: "#252b2f",
                border: "1px solid rgba(62,72,80,0.3)",
              }}
            >
              <div
                className="text-xs font-medium tracking-widest uppercase mb-2"
                style={{ fontFamily: "var(--font-jetbrains)", color: "#00aeef" }}
              >
                EMAIL
              </div>
              <div className="text-white font-medium" style={{ fontFamily: "var(--font-inter)" }}>
                trishoang2309@gmail.com
              </div>
            </div>

            <div
              className="p-6 text-left"
              style={{
                background: "#252b2f",
                border: "1px solid rgba(62,72,80,0.3)",
              }}
            >
              <div
                className="text-xs font-medium tracking-widest uppercase mb-2"
                style={{ fontFamily: "var(--font-jetbrains)", color: "#00aeef" }}
              >
                SECURE LINE
              </div>
              <div className="text-white font-medium" style={{ fontFamily: "var(--font-inter)" }}>
                0859458206
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="mailto:trishoang2309@gmail.com"
            className="inline-block px-12 py-4 font-bold uppercase tracking-widest text-xs transition-all duration-200 hover:brightness-110"
            style={{
              fontFamily: "var(--font-jetbrains)",
              background: "#00aeef",
              color: "#00344b",
              boxShadow: "0 0 20px rgba(0,174,239,0.3)",
            }}
          >
            Send Message
          </a>
        </div>
      </div>
    </section>
  );
}
