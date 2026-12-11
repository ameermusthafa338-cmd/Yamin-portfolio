
function Projects() {
  const projects = [
    {
      name: 'Personal Portfolio',
      description: 'A modern personal portfolio website built using React JS.',
      tech: 'React JS'
    },
    {
      name: 'Student Login System',
      description: 'A student login project created for programming practice.',
      tech: 'Python'
    },
    {
      name: 'WorkMate',
      description: 'A platform connecting workers and equipment providers.',
      tech: 'Web Development'
    }
  ]

  return (
    <section className="section">
      <p className="section-label">MY RECENT WORK</p>
      <h2>My <span>Projects</span></h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.name}>
            <div className="project-icon">🚀</div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span className="project-tag">{project.tech}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
