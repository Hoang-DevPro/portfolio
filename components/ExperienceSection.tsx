const experiences = [
  {
    date: "09/2025 - Present",
    company: "Vietnix",
    role: "FullStack Developer",
    description:
      "Leading end-to-end development of infrastructure management solutions and high-performance user interfaces.",
    align: "right",
  },
  {
    date: "09/2025 - Present",
    company: "Intbox Printing",
    role: "Project Manager",
    description:
      "Overseeing product lifecycles, resource allocation, and technical strategy for advanced printing solutions.",
    align: "left",
  },
  {
    date: "2024 - 08/2025",
    company: "Kim Long Calibration",
    role: "Backend Developer",
    description:
      "Developed robust server-side architecture for calibration data management and real-time monitoring systems.",
    align: "right",
  },
  {
    date: "2022 - 2023",
    company: "Wenet",
    role: "Backend Developer",
    description:
      "Engineered foundational backend services and API integrations for enterprise-scale web applications.",
    align: "left",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24"
      style={{ background: "#090f13" }}
    >
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="text-xs font-medium tracking-widest uppercase mb-3"
            style={{ fontFamily: "var(--font-jetbrains)", color: "#00aeef" }}
          >
            &gt; CAREER_LOG.txt
          </div>
          <h2
            className="text-2xl lg:text-3xl font-semibold text-white"
            style={{ fontFamily: "var(--font-oxanium)" }}
          >
            EXPERIENCE TIMELINE
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative timeline-line space-y-12">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
            >
              {/* Date & Company */}
              <div
                className={`${
                  exp.align === "right"
                    ? "md:text-right order-1"
                    : "md:order-2 md:text-left md:pl-16 order-1"
                }`}
              >
                <div
                  className="text-xs font-medium tracking-widest mb-1"
                  style={{ fontFamily: "var(--font-jetbrains)", color: "#00aeef" }}
                >
                  {exp.date}
                </div>
                <h3
                  className="text-2xl font-semibold text-white"
                  style={{ fontFamily: "var(--font-oxanium)" }}
                >
                  {exp.company}
                </h3>
              </div>

              {/* Center dot */}
              <div
                className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full hidden md:block z-10"
                style={{
                  background: "#82cfff",
                  boxShadow: "0 0 15px #00aeef",
                }}
              />

              {/* Description card */}
              <div
                className={`p-6 glow-border rounded-r-lg ${
                  exp.align === "right" ? "order-2" : "md:order-1 order-2"
                }`}
                style={{
                  background: "rgba(37,43,47,0.5)",
                  borderLeft: "4px solid #00aeef",
                }}
              >
                <div
                  className="text-xs font-medium tracking-widest uppercase mb-2"
                  style={{
                    fontFamily: "var(--font-jetbrains)",
                    color: "#82cfff",
                  }}
                >
                  {exp.role}
                </div>
                <p
                  className="text-base leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)", color: "#bdc8d1" }}
                >
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
