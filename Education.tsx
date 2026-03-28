
export default function Education() {
  const eduData = [
    {
      institution: "Vellore Institute of Technology, Chennai",
      degree: "M.Tech Integrated Software Engineering",
      duration: "2024 – 2029",
      result: "CGPA 7.86"
    },
    {
      institution: "Velammal Vidhyashram, Chennai",
      degree: "Grade 12",
      duration: "2022 – 2024",
      result: "76.4 %"
    },
    {
      institution: "The Hindu Senior Secondary School, Chennai",
      degree: "Grade 10",
      duration: "2020 – 2022",
      result: "78.6 %"
    }
  ];

  return (
    <section id="education" className="section-container">
      <h2 className="numbered-heading" data-index="3">Education</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {eduData.map((edu, index) => (
          <div
            key={index}
            style={{
              backgroundColor: 'var(--light-navy)',
              padding: '25px',
              borderRadius: '4px',
              borderLeft: '2px solid var(--green)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <h3 style={{ color: 'var(--white)', fontSize: '20px' }}>{edu.institution}</h3>
              <span style={{ color: 'var(--slate)', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                {edu.duration}
              </span>
            </div>

            <p style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)', marginTop: '10px', fontSize: '14px' }}>
              {edu.degree}
            </p>

            <p style={{ marginTop: '10px', color: 'var(--light-slate)' }}>
              {edu.result}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}