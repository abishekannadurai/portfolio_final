"use client";

export default function Navbar() {
    const navItems = ["About", "Experience", "Work", "Contact"];

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            height: '80px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 50px',
            backgroundColor: 'rgba(10, 25, 47, 0.85)',
            backdropFilter: 'blur(10px)',
            zIndex: 1000
        }}>
            
            <div style={{
                color: 'var(--green)',
                border: '2px solid var(--green)',
                padding: '8px',
                fontWeight: 'bold',
                fontFamily: 'var(--font-mono)'
            }}>A</div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                <ul style={{ display: 'flex', listStyle: 'none', gap: '25px', fontSize: '13px' }}>
                    {navItems.map((item) => (
                        <li key={item} style={{ fontFamily: 'var(--font-mono)' }}>
                            <a
                                href={`#${item.toLowerCase()}`}
                                style={{
                                    textDecoration: 'none',
                                    color: 'var(--white)',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.color = 'var(--green)'}
                                onMouseOut={(e) => e.currentTarget.style.color = 'var(--white)'}
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>

                <a
                    href="/resume.pdf"
                    target="_blank"
                    className="btn-outline"
                    style={{
                        padding: '10px 15px',
                        fontSize: '13px',
                        textDecoration: 'none',
                        border: '1px solid var(--green)',
                        color: 'var(--green)',
                        borderRadius: '4px',
                        fontFamily: 'var(--font-mono)'
                    }}
                >
                    Resume
                </a>
            </div>
        </nav>
    );
}