import { useState, useEffect } from "react";
import UploadCard from "../components/UploadCard";
import CompareView from "../components/CompareView";
import ModeSelector from "../components/ModeSelector";
import ChangeInsights from "../components/ChangeInsights";
import ReportView from "../components/ReportView";
import FAQ from "../components/FAQ";
import InternalLinks from "../components/InternalLinks";
import { compareText, analyzeChanges } from "../diffEngine";
import { Download, FileJson } from "lucide-react";

export default function CompareJsonPage() {
    const [oldLines, setOldLines] = useState([]);
    const [newLines, setNewLines] = useState([]);
    const [result, setResult] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [showReport, setShowReport] = useState(false);

    useEffect(() => {
        if (oldLines.length > 0 || newLines.length > 0) {
            runCompare(oldLines, newLines);
        }
    }, []);

    const runCompare = (oldArr, newArr) => {
        const diff = compareText(oldArr.join("\n"), newArr.join("\n"));
        setResult(diff);
        setAnalysis(analyzeChanges(diff, 'json'));
    };

    const handleOldLoad = (content) => {
        const lines = content.split('\n');
        setOldLines(lines);
        runCompare(lines, newLines);
    };

    const handleNewLoad = (content) => {
        const lines = content.split('\n');
        setNewLines(lines);
        runCompare(oldLines, lines);
    };

    const downloadResult = () => {
        const merged = [...oldLines];
        result?.forEach(change => {
            if (change.type === 'add') {
                merged.splice(change.index, 0, change.newLine);
            }
        });
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(merged.join('\n')));
        element.setAttribute('download', 'comparison-result.json');
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const faqItems = [
        {
            q: "How do I compare two JSON files?",
            a: "Upload your original JSON file and the modified version. The tool will instantly highlight all differences. You can then accept or reject changes before downloading the result."
        },
        {
            q: "Is this JSON diff tool completely free?",
            a: "Yes! Our JSON comparison tool is 100% free with no login required. Your files are compared directly in your browser and never stored on our servers."
        },
        {
            q: "Can I compare large JSON files?",
            a: "Yes, the tool can handle large files. Processing happens in your browser, so there are practically no size limits. Larger files may take a few seconds to analyze."
        },
        {
            q: "Will my JSON data be secure?",
            a: "Absolutely. We use only client-side processing. Your JSON files never leave your browser and are never sent to any server. Instant, private comparison."
        },
        {
            q: "Can I see what changed between versions?",
            a: "Yes! All changes are color-coded: additions in green, deletions in red, and modifications highlighted. You'll see exactly what changed between versions."
        },
        {
            q: "Can I download the merged result?",
            a: "Yes, after reviewing all changes, you can download the merged JSON file with your accepted modifications."
        }
    ];

    const internalLinks = [
        {
            title: "Compare Text Files",
            description: "Compare any text documents side-by-side",
            path: "/compare-text-files-online"
        },
        {
            title: "Compare CSV Files",
            description: "Find differences in data files easily",
            path: "/compare-csv-files-online"
        },
        {
            title: "File Diff Checker",
            description: "Generic file comparison tool",
            path: "/file-diff-checker-free"
        }
    ];

    return (
        <div className="seo-page compare-json-page">
            {/* Header Section */}
            <section className="page-header">
                <div className="header-content">
                    <FileJson className="header-icon" size={48} />
                    <h1>Compare JSON Files Online (Free Tool)</h1>
                    <p className="page-description">
                        This free JSON comparison tool helps you find differences between two JSON files instantly. Simply paste or upload your files and view highlighted changes.
                    </p>
                </div>
            </section>

            {/* Tool Section - FIRST */}
            <section className="tool-section">
                <div className="upload-section">
                    <UploadCard
                        title="Original JSON"
                        onLoad={handleOldLoad}
                    />
                    <UploadCard
                        title="Modified JSON"
                        onLoad={handleNewLoad}
                    />
                </div>

                {result && (
                    <div className="comparison-results">
                        {analysis && <ChangeInsights analysis={analysis} />}
                        <CompareView result={result} oldLines={oldLines} newLines={newLines} />
                        <div className="action-buttons">
                            <button onClick={() => setShowReport(!showReport)} className="btn-secondary">
                                {showReport ? 'Hide Report' : 'Show Report'}
                            </button>
                            <button onClick={downloadResult} className="btn-primary">
                                <Download size={18} /> Download Result
                            </button>
                        </div>
                        {showReport && <ReportView analysis={analysis} />}
                    </div>
                )}
            </section>

            {/* What This Tool Does */}
            <section className="what-is-section">
                <h2>What is a JSON Diff Tool?</h2>
                <p>
                    A JSON diff tool compares two JSON files and highlights exactly what changed between them. Whether you're tracking configuration updates, API responses, or data migrations, this tool makes it easy to see additions, deletions, and modifications at a glance.
                </p>
                <p>
                    Perfect for developers, DevOps engineers, and anyone who needs to verify JSON file changes without spending time manually reviewing line by line.
                </p>
            </section>

            {/* How to Use */}
            <section className="how-to-section">
                <h2>How to Compare Two JSON Files Online</h2>
                <ol className="steps-list">
                    <li><strong>Upload File 1:</strong> Select your original JSON file</li>
                    <li><strong>Upload File 2:</strong> Select your modified JSON file</li>
                    <li><strong>View Differences:</strong> See all changes highlighted in real-time</li>
                    <li><strong>Review Details:</strong> Click View Report to see detailed analysis</li>
                    <li><strong>Download:</strong> Export the merged file with your preferred changes</li>
                </ol>
            </section>

            {/* Features */}
            <section className="features-section">
                <h2>Features of This JSON Diff Tool</h2>
                <div className="features-grid">
                    <div className="feature">
                        <h3>✓ 100% Free & No Signup</h3>
                        <p>Compare unlimited JSON files without registering or paying.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Privacy First</h3>
                        <p>All comparisons happen in your browser. Files never uploaded to servers.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Fast Processing</h3>
                        <p>Instant results even with large JSON files.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Color-Coded Output</h3>
                        <p>Additions, deletions, and changes clearly marked with colors.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Detailed Insights</h3>
                        <p>Get statistics on changes, additions, and deletions.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Download Results</h3>
                        <p>Export merged files or comparison reports.</p>
                    </div>
                </div>
            </section>

            {/* When to Use */}
            <section className="when-to-use-section">
                <h2>When to Use a JSON Comparison Tool</h2>
                <ul className="use-cases-list">
                    <li><strong>API Response Validation:</strong> Compare API responses between versions</li>
                    <li><strong>Configuration Files:</strong> Track changes in app configs or environment files</li>
                    <li><strong>Data Migrations:</strong> Verify transformed data integrity</li>
                    <li><strong>Package Updates:</strong> Review changes in package.json or settings</li>
                    <li><strong>Code Reviews:</strong> Compare JSON changes without complex Git workflows</li>
                    <li><strong>Database Auditing:</strong> Track JSON record modifications</li>
                </ul>
            </section>

            {/* FAQ */}
            <FAQ items={faqItems} />

            {/* Internal Links */}
            <InternalLinks links={internalLinks} />
        </div>
    );
}
