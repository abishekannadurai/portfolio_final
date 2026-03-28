export default function Hero() {
    return (
        <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)', marginBottom: '20px' }}>Hi, my name is</p>
            <h1 style={{ fontSize: 'clamp(40px, 8vw, 80px)', color: 'var(--white)', fontWeight: 700 }}>Abishek.</h1>
            <h2 style={{ fontSize: 'clamp(30px, 7vw, 60px)', color: 'var(--slate)', fontWeight: 700, lineHeight: 1 }}>I build solutions for the future.</h2>
            <p style={{ maxWidth: '540px', marginTop: '20px', fontSize: '20px' }}>
                I’m an aspiring Software Engineer at <span style={{ color: 'var(--green)' }}>VIT Chennai</span>.
                I specialize in problem-solving and have a growing interest in <span style={{ color: 'var(--green)' }}>Machine learning</span>.
            </p>
            <div style={{ marginTop: '50px' }}>
                <a href="#work" className="btn-outline">Check out my projects!</a>
            </div>
        </section>
    );
}