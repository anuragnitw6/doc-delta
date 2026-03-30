import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileDiff, Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isToolsOpen, setIsToolsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <FileDiff size={24} />
                    <span>File Comparator</span>
                </Link>

                <button className="mobile-menu-btn" onClick={toggleMenu}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <div className={`nav-links ${isOpen ? 'open' : ''}`}>
                    <Link to="/" onClick={closeMenu}>Home</Link>
                    
                    <div className="nav-dropdown">
                        <button 
                            className="nav-dropdown-btn"
                            onClick={() => setIsToolsOpen(!isToolsOpen)}
                        >
                            Tools <ChevronDown size={16} />
                        </button>
                        {(isToolsOpen || !isOpen) && (
                            <div className="dropdown-menu">
                                <Link to="/compare" onClick={closeMenu}>General Diff</Link>
                                <Link to="/compare-json-files-online" onClick={closeMenu}>JSON Comparison</Link>
                                <Link to="/compare-text-files-online" onClick={closeMenu}>Text Comparison</Link>
                                <Link to="/compare-csv-files-online" onClick={closeMenu}>CSV Comparison</Link>
                                <Link to="/invoice-extractor" onClick={closeMenu}>Invoice Extractor</Link>
                                <Link to="/file-diff-checker-free" onClick={closeMenu}>File Diff Checker</Link>
                            </div>
                        )}
                    </div>
                    
                    <Link to="/pricing" onClick={closeMenu}>Pricing</Link>
                </div>
            </div>
        </nav>
    );
}
