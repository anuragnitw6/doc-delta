import { useState, useEffect } from "react";
import UploadCard from "../components/UploadCard";
import CompareView from "../components/CompareView";
import ModeSelector from "../components/ModeSelector";
import ChangeInsights from "../components/ChangeInsights";
import ReportView from "../components/ReportView";
import FAQ from "../components/FAQ";
import InternalLinks from "../components/InternalLinks";
import { compareText, analyzeChanges } from "../diffEngine";
import { Download, GitCompare } from "lucide-react";

export default function FileComparisonPage() {
    const [oldLines, setOldLines] = useState([]);
    const [newLines, setNewLines] = useState([]);
    const [result, setResult] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [mode, setMode] = useState('generic');
    const [showReport, setShowReport] = useState(false);

    useEffect(() => {
        if (oldLines.length > 0 || newLines.length > 0) {
            runCompare(oldLines, newLines);
        }
    }, [mode]);

    const runCompare = (oldArr, newArr) => {
        const diff = compareText(oldArr.join("\n"), newArr.join("\n"));
        setResult(diff);
        setAnalysis(analyzeChanges(diff, mode));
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
        element.setAttribute('download', 'file-comparison-result.txt');
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const faqItems = [
        {
            q: "How do I compare two files for free?",
            a: "Simply upload your two files (any format) to our free file diff checker. Compare instantly with no signup required. Results appear immediately."
        },
        {
            q: "Is this file comparison tool really free?",
            a: "100% free, forever! No credit card, no account, no limits. Compare as many files as you need without any cost."
        },
        {
            q: "What types of files can I compare?",
            a: "You can compare any text-based files: documents, code, config files, logs, data files, or any plain text content."
        },
        {
            q: "Will my files be kept private?",
            a: "Absolutely yes. All file processing happens in your browser. Your files are never uploaded to any server. 100% private comparison."
        },
        {
            q: "Can I see a detailed change report?",
            a: "Yes! Click 'Show Report' to see detailed statistics including total changes, additions, deletions, and affected lines."
        },
        {
            q: "How do I export the comparison results?",
            a: "Download the merged file with accepted changes, or export the detailed comparison report. Options available after comparison."
        }
    ];

    const internalLinks = [
        {
            title: "Compare JSON Files",
            description: "Specialized JSON and config comparison",
            path: "/compare-json-files-online"
        },
        {
            title: "Compare Text Files",
            description: "Document and text file comparison",
            path: "/compare-text-files-online"
        },
        {
            title: "Compare CSV Files",
            description: "Spreadsheet and data file comparison",
            path: "/compare-csv-files-online"
        }
    ];

    return (
        <div className="seo-page file-comparison-page">
            {/* Header Section */}
            <section className="page-header">
                <div className="header-content">
                    <GitCompare className="header-icon" size={48} />
                    <h1>File Diff Checker - Free Online Tool</h1>
                    <p className="page-description">
                        Compare any two files instantly and see all differences highlighted. Free, fast, and completely private.
                    </p>
                </div>
            </section>

            {/* Tool Section - FIRST */}
            <section className="tool-section">
                <div className="upload-section">
                    <UploadCard
                        title="File 1 (Original)"
                        onLoad={handleOldLoad}
                    />
                    <UploadCard
                        title="File 2 (Modified)"
                        onLoad={handleNewLoad}
                    />
                </div>

                {/* Mode Selector */}
                <div className="mode-selector-container">
                    <ModeSelector mode={mode} setMode={setMode} />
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

            {/* What is a Diff Checker */}
            <section className="what-is-section">
                <h2>What is a File Diff Checker?</h2>
                <p>
                    A file diff checker compares two files and highlights every difference between them. It's an essential tool for anyone who needs to understand what changed in documents, code, configurations, or any text-based content.
                </p>
                <p>
                    Whether you're a developer, content creator, data analyst, or business professional, this free file comparison tool helps you spot changes instantly without complex workflows or expensive software.
                </p>
            </section>

            {/* How to Use */}
            <section className="how-to-section">
                <h2>How to Use This Free File Diff Checker</h2>
                <ol className="steps-list">
                    <li><strong>Upload First File:</strong> Select your original or current version</li>
                    <li><strong>Upload Second File:</strong> Select the file to compare against</li>
                    <li><strong>See Differences:</strong> Instantly view all changes highlighted in color</li>
                    <li><strong>Choose Comparison Mode:</strong> Select generic, code, JSON, or CSV mode</li>
                    <li><strong>Download Results:</strong> Export your merged file or comparison details</li>
                </ol>
            </section>

            {/* Features */}
            <section className="features-section">
                <h2>Features of Our File Diff Checker</h2>
                <div className="features-grid">
                    <div className="feature">
                        <h3>✓ Completely Free</h3>
                        <p>Zero cost. No trial period, no premium upsell, no hidden fees.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ No Registration</h3>
                        <p>Start comparing files instantly. No account or signup required.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ 100% Private</h3>
                        <p>All processing in your browser. Files never sent to any server.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Lightning Speed</h3>
                        <p>Instant results, even for large files. No waiting or buffering.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Multiple Modes</h3>
                        <p>Optimized comparison for generic files, code, JSON, and CSV formats.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Smart Highlighting</h3>
                        <p>Color-coded differences make changes crystal clear: green for additions, red for deletions.</p>
                    </div>
                </div>
            </section>

            {/* When to Use */}
            <section className="when-to-use-section">
                <h2>When to Use a File Diff Checker</h2>
                <ul className="use-cases-list">
                    <li><strong>Code Review:</strong> Compare code versions without git complexity</li>
                    <li><strong>Document Changes:</strong> Track edits in essays, reports, or technical docs</li>
                    <li><strong>Configuration Audit:</strong> Review changes in config files across versions</li>
                    <li><strong>Data Verification:</strong> Confirm data transformation results</li>
                    <li><strong>Legal Review:</strong> Track changes in contracts or agreements</li>
                    <li><strong>Quality Assurance:</strong> Verify expected changes in output files</li>
                    <li><strong>System Admin:</strong> Compare log files or configuration backups</li>
                    <li><strong>Backup Verification:</strong> Confirm backup files match originals</li>
                </ul>
            </section>

            {/* Why Choose Our Tool */}
            <section className="why-choose-section">
                <h2>Why Choose Our File Diff Checker?</h2>
                <div className="reasons-list">
                    <div className="reason">
                        <h3>⚡ Faster Than Alternatives</h3>
                        <p>No server-side processing. Compare files instantly on your device.</p>
                    </div>
                    <div className="reason">
                        <h3>🔒 Maximum Privacy</h3>
                        <p>Unlike other tools, your files never leave your browser. We can't see them.</p>
                    </div>
                    <div className="reason">
                        <h3>💯 Always Free</h3>
                        <p>No freemium model. The full feature set is forever free.</p>
                    </div>
                    <div className="reason">
                        <h3>🎯 Accurate Results</h3>
                        <p>Precise diff algorithm catches every change, no false positives.</p>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <FAQ items={faqItems} />

            {/* Internal Links */}
            <InternalLinks links={internalLinks} />
        </div>
    );
}
