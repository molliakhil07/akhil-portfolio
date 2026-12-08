
import { Briefcase, CalendarDays, CheckCircle2 } from "lucide-react"

const projects = [
  {
    name: "TaskFlow",
    description: "A task management application built during the internship.",
  },
  {
    name: "DevSpace",
    description: "A developer-focused web application.",
  },
  {
    name: "BlogSphere",
    description: "A blogging platform with a professional black and grey interface.",
  },
]

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Responsive Web Design",
  "Frontend Development",
  "Full Stack Web Development",
  "Git & GitHub",
]

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-container">

        <div className="section-heading">
          <div>
            <span className="section-index">05 / EXPERIENCE</span>
            <h2>Internship Experience</h2>
          </div>
          <p className="section-aside">
            Learning, building, and growing through real-world experience.
          </p>
        </div>

        <article className="surface-card experience-card">

          <div className="experience-header">
            <div className="experience-icon">
              <Briefcase size={22} />
            </div>

            <div className="experience-title">
              <span className="card-kicker">APEXPLANET SOFTWARE PVT. LTD.</span>
              <h3>Full Stack Web Development Intern</h3>

              <div className="experience-meta">
                <span>
                  <CalendarDays size={14} />
                  11 Oct 2026 – 24 Nov 2026
                </span>
                <span>45 Days</span>
              </div>
            </div>
          </div>

          <div className="experience-divider" />

          <div className="experience-content">
            <h4 className="experience-subheading">Projects Worked On</h4>

            <div className="internship-projects">
              {projects.map((project) => (
                <div className="internship-project" key={project.name}>
                  <CheckCircle2 size={17} />
                  <div>
                    <h5>{project.name}</h5>
                    <p>{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="experience-divider" />

          <div className="experience-content">
            <h4 className="experience-subheading">Skills Developed</h4>

            <div className="experience-skills">
              {skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

        </article>
      </div>
    </section>
  )
}

export default Experience
