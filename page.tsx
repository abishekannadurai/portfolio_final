import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Projects from '../components/Projects';

export default function Home() {
  return (
    <main style={{ padding: '0 50px' }}>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Projects />
      <section id="contact" style={{ textAlign: 'center', padding: '150px 0' }}>
        <h2 style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>What's Next?</h2>
        <h3 style={{ color: 'var(--white)', fontSize: '50px', margin: '20px 0' }}>Get In Touch</h3>
        <p style={{ maxWidth: '600px', margin: '0 auto 50px' }}>I'm currently looking for internships! My inbox is always open.</p>
        <a
          href="mailto:abishekdurai20@gmail.com?subject=Portfolio Contact&body=Hi Abishek,"
          className="btn-outline"
        >
          Say Hello
        </a>
      </section>
    </main>
  );
}