"use client";

const socialLinks = [
  { label: "Github", href: "https://github.com/Hoang-DevPro" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hoang-nguyen-72076b1b8/" },
];

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        background: "#090f13",
        borderColor: "rgba(62,72,80,0.2)",
      }}
    >
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 lg:px-16 py-8 max-w-[1280px] mx-auto">
        {/* Left: brand */}
        <div className="flex flex-col items-center md:items-start mb-6 md:mb-0">
          <div
            className="text-xl font-semibold uppercase mb-2"
            style={{ fontFamily: "var(--font-oxanium)", color: "#82cfff" }}
          >
            VO NGUYEN HOANG
          </div>
        </div>

        {/* Right: social links */}
        <div className="flex gap-8">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs tracking-widest transition-colors duration-200"
              style={{ fontFamily: "var(--font-jetbrains)", color: "#bdc8d1" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#82cfff")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#bdc8d1")
              }
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
