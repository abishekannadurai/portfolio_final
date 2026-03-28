"use client";
import { useState } from 'react';

export default function Experience() {
    // State to track which link is being hovered
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const experiences = [
        {
            role: "Developer",
            company: "Microsoft Innovation Club",
            url: "https://www.microsoftinnovations.club/",
            range: "2025 - Present",
            duties: [
                "Serving as a developer within the Development Department.",

            ]
        },
        {
            role: "Photographer",
            company: "Photography Club",
            url: "#",
            range: "2024 - Present",
            duties: [
                "Capturing high-quality visual content for club events.",

            ]
        }
    ];

    return (
        <section id="experience" className="section-container">
            <h2 className="numbered-heading" data-index="2">Where I’ve Worked</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {experiences.map((exp, index) => (
                    <div key={index} style={{ borderLeft: '2px solid var(--lightest-navy)', paddingLeft: '20px', position: 'relative' }}>
                        <h3 style={{ color: 'var(--white)', fontSize: '22px' }}>
                            {exp.role}
                            <span style={{ color: 'var(--green)' }}> @ </span>
                            <a
                                href={exp.url}
                                target="_blank"
                                rel="noreferrer"
                                // Change color on hover
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                style={{
                                    textDecoration: 'none',
                                    transition: 'all 0.3s ease',
                                    // If this specific link is hovered, change to white (or any color you like)
                                    color: hoveredIndex === index ? 'var(--white)' : 'var(--green)',
                                    backgroundColor: hoveredIndex === index ? 'rgba(100, 255, 218, 0.1)' : 'transparent',
                                    padding: '2px 5px',
                                    borderRadius: '4px'
                                }}
                            >
                                {exp.company}
                            </a>
                        </h3>

                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--light-slate)' }}>
                            {exp.range}
                        </p>

                        <ul style={{ marginTop: '20px', listStyle: 'none', padding: 0 }}>
                            {exp.duties.map((duty, i) => (
                                <li key={i} style={{ position: 'relative', paddingLeft: '25px', marginBottom: '10px' }}>
                                    <span style={{ color: 'var(--green)', position: 'absolute', left: 0 }}>▹</span>
                                    {duty}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}