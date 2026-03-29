import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function InternalLinks({ links }) {
    return (
        <section className="internal-links-section">
            <h2>Try Our Other Comparison Tools</h2>
            <div className="links-grid">
                {links.map((link, idx) => (
                    <Link
                        key={idx}
                        to={link.path}
                        className="link-card"
                    >
                        <h3>{link.title}</h3>
                        <p>{link.description}</p>
                        <span className="link-arrow">
                            {link.title} <ArrowRight size={16} />
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
