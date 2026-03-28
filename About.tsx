"use client";

export default function About() {
    const skills = ['Python', 'Java', 'Next.js', 'Machine Learning', 'MySQL', 'Arduino','BlockChain','DSA'];

    return (
        <section id="about" className="section-container">
            <h2 className="numbered-heading" data-index="1">About Me</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '50px', alignItems: 'flex-start' }}>


                <div>
                    <p style={{ marginBottom: '15px' }}>
                        I am a student at VIT pursuing M.Tech Integrated Software Engineering.
                        I enjoy solving problems and have a growing interest in <span style={{ color: 'var(--green)' }}>Machine Learning</span>.
                    </p>
                    <p style={{ marginBottom: '15px' }}>
                        I’m eager to work on real projects to gain practical experience, learn new skills,
                        and handle real-world challenges.
                    </p>
                    <p>Here are a few technologies I’ve been working with recently:</p>
                    <ul style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, minmax(140px, 200px))',
                        listStyle: 'none',
                        padding: 0,
                        marginTop: '20px'
                    }}>
                        {skills.map(skill => (
                            <li key={skill} style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', marginBottom: '10px', paddingLeft: '20px', position: 'relative' }}>
                                <span style={{ color: 'var(--green)', position: 'absolute', left: 0 }}>▹</span> {skill}
                            </li>
                        ))}
                    </ul>
                </div>


                <div style={{ position: 'relative', width: '300px', height: '300px', margin: '0 auto' }}>


                    <div style={{
                        position: 'absolute',
                        top: '20px',
                        left: '20px',
                        width: '100%',
                        height: '100%',
                        border: '2px solid var(--green)',
                        borderRadius: '4px',
                        zIndex: -1 
                    }}></div>

                    <div style={{
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'var(--green)',
                        borderRadius: '4px',
                        overflow: 'hidden',
                        position: 'relative'
                    }}>
                        <img
                            src="/abishek.jpg"
                            alt="Abishek"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',


                            }}


                        />
                    </div>
                </div>
            </div>
        </section>
    );
}