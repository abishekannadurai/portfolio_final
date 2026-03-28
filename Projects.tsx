export default function Projects() {
    const projs = [
        { title: "Chess App", tech: "Python", desc: "A functional chess game logic." },
        { title: "Secure Transmission", tech: "C / Arduino", desc: "Secure data node communication." }
    ];
    return (
        <section id="work">
            <h2 className="numbered-heading" data-index="4">Projects</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {projs.map((p, i) => (
                    <div key={i} style={{ backgroundColor: 'var(--light-navy)', padding: '30px', borderRadius: '4px' }}>
                        <h4 style={{ color: 'var(--white)', fontSize: '24px' }}>{p.title}</h4>
                        <p style={{ margin: '15px 0' }}>{p.desc}</p>
                        <p style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{p.tech}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}