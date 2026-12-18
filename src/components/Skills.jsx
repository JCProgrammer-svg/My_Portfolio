import icons from '../data/skillIcons.json'

export default function Skills() {
  return (
    <section id="skills" className="reveal" aria-labelledby="h-skills">
      <h2 id="h-skills" className="sh">Skills</h2>
      <div className="icons">
        {icons.map((s) => (
          <div className="card ico" key={s.name}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="40"
              height="40"
              {...(s.stroke
                ? { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
                : { fill: 'currentColor' })}
              dangerouslySetInnerHTML={{ __html: s.inner }}
            />
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
