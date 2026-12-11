
function Skills() {
  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React JS',
    'Python',
    'Git & GitHub',
    'Microsoft Excel'
  ]

  return (
    <section className="section">
      <p className="section-label">MY TECHNICAL EXPERTISE</p>
      <h2>My <span>Skills</span></h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            <span>✦</span>
            <h3>{skill}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
