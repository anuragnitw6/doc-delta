import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, FileText, Code, FileCheck, Upload, SplitSquareHorizontal, Download } from 'lucide-react';

export default function Home() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1>Understand what actually changed between two files</h1>
                    <p className="hero-subtitle">
                        Secure, fast, and private file comparison. No login required.
                    </p>
                    <Link to="/compare" className="cta-button">
                        Compare Files <ArrowRight size={20} />
                    </Link>
                    <div className="trust-badges">
                        <span className="badge"><Shield size={16} /> No login required</span>
                        <span className="badge"><Zap size={16} /> Files stay in browser</span>
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="use-cases">
                <h2>Perfect for...</h2>
                <div className="grid-cards">
                    <div className="card">
                        <FileText className="icon" />
                        <h3>Contracts</h3>
                        <p>Spot changes in legal agreements instantly.</p>
                    </div>
                    <div className="card">
                        <Code className="icon" />
                        <h3>Code</h3>
                        <p>Review code diffs without git complexity.</p>
                    </div>
                    <div className="card">
                        <FileCheck className="icon" />
                        <h3>Policies</h3>
                        <p>Track updates in compliance documents.</p>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="how-it-works">
                <h2>How It Works</h2>
                <div className="steps">
                    <div className="step">
                        <div className="step-icon"><Upload /></div>
                        <h3>1. Upload</h3>
                        <p>Select your old and new files.</p>
                    </div>
                    <div className="step">
                        <div className="step-icon"><SplitSquareHorizontal /></div>
                        <h3>2. Compare</h3>
                        <p>See changes highlighted side-by-side.</p>
                    </div>
                    <div className="step">
                        <div className="step-icon"><Download /></div>
                        <h3>3. Apply & Export</h3>
                        <p>Merge changes and download the result.</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} File Comparator. All rights reserved.</p>
            </footer>
        </div>
    );
}
