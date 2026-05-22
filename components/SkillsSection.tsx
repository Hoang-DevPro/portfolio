const skills = [
  {
    icon: "terminal",
    title: "Backend",
    tags: ["NestJS", "Node.js", "TypeScript", "Redis", "GraphQL"],
  },
  {
    icon: "layers",
    title: "Frontend",
    tags: ["ReactJS", "TailwindCSS", "Next.js", "TypeScript"],
  },
  {
    icon: "database",
    title: "Databases",
    tags: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    icon: "architecture",
    title: "Architecture",
    tags: ["Microservices", "Event-Driven", "REST API", "WebSocket"],
  },
  {
    icon: "cloud",
    title: "DevOps",
    tags: ["Docker", "CI/CD", "Github Actions", "Linux"],
  },
  {
    icon: "security",
    title: "Security",
    tags: ["OAuth2", "JWT", "Encryptions", "Rate Limiting"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24" style={{ background: "#0f1418" }}>
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        {/* Section header */}
        <div className="mb-16">
          <div
            className="text-xs font-medium tracking-widest uppercase mb-3"
            style={{ fontFamily: "var(--font-jetbrains)", color: "#00aeef" }}
          >
            &gt; SKILLS_MATRIX.json
          </div>
          <h2
            className="text-2xl lg:text-3xl font-semibold text-white"
            style={{ fontFamily: "var(--font-oxanium)" }}
          >
            SPECIALIZE SKILLS
          </h2>
          <div
            className="w-24 h-1 mt-3"
            style={{
              background: "#00aeef",
              boxShadow: "0 0 10px #00aeef",
            }}
          />
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="group p-8 glow-border transition-all duration-300"
              style={{ background: "rgba(37,43,47,0.5)" }}
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <span
                  className="material-symbols-outlined"
                  style={{ color: "#00aeef", fontSize: "36px" }}
                >
                  {skill.icon}
                </span>
                <h3
                  className="text-xl font-semibold text-white"
                  style={{ fontFamily: "var(--font-oxanium)" }}
                >
                  {skill.title}
                </h3>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs rounded"
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      color: "#00aeef",
                      border: "1px solid rgba(0,174,239,0.4)",
                      background: "rgba(0,174,239,0.05)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
