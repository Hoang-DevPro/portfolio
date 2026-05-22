const projects = [
  {
    title: "AI Content Automation System",
    year: "2024",
    description:
      "An intelligent system for generating and scheduling high-quality content across multiple channels. Leverages advanced LLMs and Redis for high-concurrency processing.",
    tags: ["NESTJS", "REDIS", "OPENAI", "TYPESCRIPT"],
    icon: "open_in_new",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBpaw9LNAYrzC1aqbgnf48gXcKvYvjVEfM4Is3ADFiQCnr-zKW0NI6B7CDwTBH36P-8Fhy3qPo8uq0qAJBg6UxBwBHrQjzq-M6OsPaMgER4P77LYr_OfXrpP2DfFoTT0tjr8uZ3bkIbVPwhyDyMU96gsxcsdXqu0AfT7-BzOBhQ0c5esVjeqpiukfAb5zZgK4kt_EZev337QVVfFf9XsOq_HbWB_2l26W0pE24U7sYhR2-sMdXxt4Dw8wumkOCfCddu0bB12dPf9ru",
    link: "#",
  },
  {
    title: "Competitor Strategy Analysis",
    year: "2024",
    description:
      "Real-time data scraping and analysis platform that tracks competitor movements and identifies market gaps using Playwright and a React-based dashboard.",
    tags: ["PLAYWRIGHT", "REACTJS", "NESTJS", "POSTGRESQL"],
    icon: "monitoring",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbHpnmcb9nf6kQfEXSBXy9PLhIcEOPOfJLShQlgVfwlCi0fwcNXA-GQnLjP7BcFbRBVpOMkynuHjwU5NLA3fYH32tPufPOrEM72m3tddIoB8NxG0zTucYlNB4EyffHG66Tl2A0QpSV6s3TGdSKlsJgvJiIzFXjjOe3HSpzva2qL21aqvIvdqllVMN3-ZkTSatl28JR60KPmHOSFYGc3rZR7q91a8xMX9TyDGcpGT542rYUjR4J5l6iALHOI717LdV8Sh-Kzp510ZQYT",
    link: "#",
  },
  {
    title: "Infrastructure Management Platform",
    year: "2025",
    description:
      "Enterprise-grade infrastructure monitoring and management solution with real-time dashboards, alerting systems, and automated deployment pipelines.",
    tags: ["NESTJS", "DOCKER", "POSTGRESQL", "REACTJS"],
    icon: "dns",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqbdcluDZDfufVtCXu6pGpbNWniFSRtD9R_pBedP_vYTzTRj8qsCCrkL1utuhxXpVp25GcE3_dy76hQ4tR2Abaay7Ua2ZDHe6GDrNonYoEM7dDpwEAPTHxq_H1r_PJpfqsZeKD7WPwphyZE24rDHYY1njHQgM1fAuGiYKPlvJXIbTU_b1g_xSSCYss5E9xo2VNnseo1NLkwiKFYEIzKhLKJSOqHcCOIKECgn9nz729NP7K6BKO6EaupoHQ5jMvQwP2R5TSz3YXTu-R",
    link: "#",
  },
  {
    title: "Calibration Data Management System",
    year: "2024",
    description:
      "Robust server-side architecture for calibration data management with real-time monitoring, automated reporting, and regulatory compliance tracking.",
    tags: ["NESTJS", "TYPESCRIPT", "MONGODB", "WEBSOCKET"],
    icon: "precision_manufacturing",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCNCOYZyVz-z15d4YmHMOomk6bwP1Ee6dj2GNPG-uho_6c5N31XzW0lRWeDN5Fi0CeoSLdxn0G8KsRnJrJr2pddxsQwd2xV4bnV_TQGqVOL4rPEUFaTETuuBGHR-ZhN7bMo1Ls62yUFLSRQmrbqWoX48EYbC0rGLmfKh0aAdT9tRCoLFzZBRA9j8N7c98arKWkyJBYkFdapI050jl46AqVc7vtYkXatk9E-LWCdmHC7TwvmoZ4A0tt_iWxc_ZfcmF0bcJte8DE3FrI7",
    link: "#",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24" style={{ background: "#0f1418" }}>
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="mb-16">
          <div
            className="text-xs font-medium tracking-widest uppercase mb-3"
            style={{ fontFamily: "var(--font-jetbrains)", color: "#00aeef" }}
          >
            &gt; PROJECTS_DB.query
          </div>
          <h2
            className="text-2xl lg:text-3xl font-semibold text-white"
            style={{ fontFamily: "var(--font-oxanium)" }}
          >
            FEATURED PROJECTS
          </h2>
          <div
            className="w-24 h-1 mt-3"
            style={{ background: "#00aeef", boxShadow: "0 0 10px #00aeef" }}
          />
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative glow-border p-4 transition-all duration-300"
              style={{ background: "#1b2024" }}
            >
              {/* Project image */}
              <div className="relative h-64 mb-6 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(0,174,239,0.2)" }}
                >
                  <a
                    href={project.link}
                    className="material-symbols-outlined text-white"
                    style={{ fontSize: "48px" }}
                  >
                    {project.icon}
                  </a>
                </div>
              </div>

              {/* Project info */}
              <div className="space-y-4 px-4 pb-4">
                <div className="flex justify-between items-center">
                  <h3
                    className="text-xl font-semibold text-white"
                    style={{ fontFamily: "var(--font-oxanium)" }}
                  >
                    {project.title}
                  </h3>
                  <span
                    className="text-xs font-medium"
                    style={{ fontFamily: "var(--font-jetbrains)", color: "#82cfff" }}
                  >
                    {project.year}
                  </span>
                </div>

                <p
                  className="text-base leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)", color: "#bdc8d1" }}
                >
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded"
                      style={{
                        fontFamily: "var(--font-jetbrains)",
                        color: "#00aeef",
                        background: "#30353a",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
