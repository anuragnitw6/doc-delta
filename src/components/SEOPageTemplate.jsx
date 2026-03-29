import { Helmet } from 'react-helmet';
import FAQ from './FAQ';
import InternalLinks from './InternalLinks';

export default function SEOPageTemplate({
    title,
    description,
    seoTitle,
    seoDescription,
    children,
    faqItems,
    internalLinks,
    keywords
}) {
    return (
        <>
            <Helmet>
                <title>{seoTitle}</title>
                <meta name="description" content={seoDescription} />
                <meta name="keywords" content={keywords} />
            </Helmet>
            <div className="seo-page">
                <section className="page-header">
                    <h1>{title}</h1>
                    <p className="page-description">{description}</p>
                </section>

                {/* Tool Section */}
                <section className="tool-section">
                    {children}
                </section>

                {/* How To Use */}
                <section className="how-to-section">
                    <h2>How to {title}</h2>
                    <ol className="steps-list">
                        <li><strong>Upload Files:</strong> Select your original and modified files</li>
                        <li><strong>View Differences:</strong> See highlighted changes side-by-side</li>
                        <li><strong>Apply Changes:</strong> Accept or reject individual changes</li>
                        <li><strong>Download Results:</strong> Export your merged file</li>
                    </ol>
                </section>

                {/* Features */}
                <section className="features-section">
                    <h2>Features of This File Diff Tool</h2>
                    <div className="features-list">
                        <div className="feature">
                            <h3>✓ 100% Free</h3>
                            <p>No credit card, no signup, no hidden fees.</p>
                        </div>
                        <div className="feature">
                            <h3>✓ Privacy Guaranteed</h3>
                            <p>Files never leave your browser. Processed locally.</p>
                        </div>
                        <div className="feature">
                            <h3>✓ Fast & Accurate</h3>
                            <p>Instantly identify every difference with precise highlighting.</p>
                        </div>
                        <div className="feature">
                            <h3>✓ Easy to Use</h3>
                            <p>Simple, intuitive interface. Works on desktop and mobile.</p>
                        </div>
                    </div>
                </section>

                {/* When to Use */}
                <section className="when-to-use-section">
                    <h2>When Might You Use This Tool?</h2>
                    <ul className="use-cases-list">
                        <li>Code reviews without complex git workflows</li>
                        <li>Comparing document versions before publishing</li>
                        <li>Tracking changes in configuration files</li>
                        <li>Auditing policy or contract updates</li>
                        <li>Database record migration verification</li>
                        <li>Testing data transformations</li>
                    </ul>
                </section>

                {/* FAQ */}
                {faqItems && <FAQ items={faqItems} />}

                {/* Internal Links */}
                {internalLinks && <InternalLinks links={internalLinks} />}
            </div>
        </>
    );
}
