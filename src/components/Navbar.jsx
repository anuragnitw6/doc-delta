import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileDiff, Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <FileDiff size={24} />
                    <span>DocDelta</span>
                </Link>

                <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <div className={`nav-links ${isOpen ? 'open' : ''}`}>
                    <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/compare" onClick={() => setIsOpen(false)}>Compare</Link>
                    <Link to="/pricing" onClick={() => setIsOpen(false)}>Pricing</Link>
                </div>
            </div>
        </nav>
    );
}
