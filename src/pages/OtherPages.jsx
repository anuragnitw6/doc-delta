export function Pricing() {
    return (
        <div className="page-container">
            <h1>Pricing</h1>
            <div className="pricing-grid">
                <div className="pricing-card">
                    <h2>Free</h2>
                    <p className="price">$0</p>
                    <ul>
                        <li>Text files</li>
                        <li>Small size</li>
                        <li>Manual apply</li>
                    </ul>
                    <button className="primary-btn">Current Plan</button>
                </div>
                <div className="pricing-card pro">
                    <h2>Pro (Coming Soon)</h2>
                    <p className="price">$9</p>
                    <ul>
                        <li>PDFs</li>
                        <li>Large files</li>
                        <li>AI explanation</li>
                        <li>Export summary</li>
                    </ul>
                    <button className="primary-btn secondary" disabled>Coming Soon</button>
                </div>
            </div>
        </div>
    );
}

export function Docs() {
    return (
        <div className="page-container">
            <h1>Documentation</h1>
            <div className="docs-content">
                <h2>Supported File Types</h2>
                <p>Currently, we support plain text files (.txt, .md, .js, .json, etc.).</p>
                <h2>How Diff Works</h2>
                <p>We use a line-by-line comparison algorithm to detect additions, deletions, and modifications.</p>
                <h2>Limitations</h2>
                <p>Large files may cause performance issues in the browser.</p>
            </div>
        </div>
    );
}

export function Feedback() {
    return (
        <div className="page-container">
            <h1>Feedback</h1>
            <p>We'd love to hear from you!</p>
            <div className="feedback-options">
                <button className="secondary-btn">Report a Bug</button>
                <button className="secondary-btn">Request Feature</button>
                <button className="secondary-btn">General Feedback</button>
            </div>
        </div>
    );
}
