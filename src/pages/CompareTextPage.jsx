import { useState, useEffect } from "react";
import UploadCard from "../components/UploadCard";
import CompareView from "../components/CompareView";
import ModeSelector from "../components/ModeSelector";
import ChangeInsights from "../components/ChangeInsights";
import ReportView from "../components/ReportView";
import FAQ from "../components/FAQ";
import InternalLinks from "../components/InternalLinks";
import { compareText, analyzeChanges } from "../diffEngine";
import { Download, FileText } from "lucide-react";

export default function CompareTextPage() {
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
        setAnalysis(analyzeChanges(diff, 'generic'));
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
        element.setAttribute('download', 'text-comparison-result.txt');
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const faqItems = [
        {
            q: "How do I compare two text files?",
            a: "Upload your original text file and the modified version. The tool instantly shows all differences with additions in green, deletions in red, and changes highlighted."
        },
        {
            q: "Is this text comparison tool free?",
            a: "100% free! No credit card needed, no account required. All processing happens in your browser with zero data tracking or storage."
        },
        {
            q: "Can I compare large text files?",
            a: "Yes! The tool handles files of any size. Since processing is done locally on your device, there are no practical size limitations."
        },
        {
            q: "Is my text data private?",
            a: "Completely private. Your files are compared only in your browser. They never touch our servers. Instant and secure comparison."
        },
        {
            q: "What can I use this for?",
            a: "Perfect for comparing documents, essays, logs, code snippets, configuration files, permissions, or any text content where you need to see what changed."
        },
        {
            q: "Can I export the comparison?",
            a: "Yes, you can download the comparison report as a file, or export the merged text with your accepted changes."
        }
    ];

    const internalLinks = [
        {
            title: "Compare JSON Files",
            description: "Compare JSON and config files precisely",
            path: "/compare-json-files-online"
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
        <div className="seo-page compare-text-page">
            {/* Header Section */}
            <section className="page-header">
                <div className="header-content">
                    <FileText className="header-icon" size={48} />
                    <h1>Compare Text Files Online (Free Tool)</h1>
                    <p className="page-description">
                        This free text comparison tool helps you find differences between documents instantly. Upload your files and see highlighted changes side-by-side.
                    </p>
                </div>
            </section>

            {/* Tool Section - FIRST */}
            <section className="tool-section">
                <div className="upload-section">
                    <UploadCard
                        title="Original Text"
                        onLoad={handleOldLoad}
                    />
                    <UploadCard
                        title="Modified Text"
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
                <h2>What is a Text Diff Tool?</h2>
                <p>
                    A text diff tool compares two text files and instantly highlights what changed between them. Whether you're editing essays, reviewing logs, or tracking document changes, this tool makes it easy to spot every addition, deletion, and modification.
                </p>
                <p>
                    Perfect for content writers, document reviewers, system administrators, and anyone who needs to understand what changed in text files.
                </p>
            </section>

            {/* How to Use */}
            <section className="how-to-section">
                <h2>How to Compare Two Text Files Online</h2>
                <ol className="steps-list">
                    <li><strong>Upload Original:</strong> Select your first text file</li>
                    <li><strong>Upload Modified:</strong> Select the updated version</li>
                    <li><strong>View Instantly:</strong> See color-coded differences immediately</li>
                    <li><strong>Analyze Changes:</strong> Get statistics and detailed insights</li>
                    <li><strong>Download Results:</strong> Export the comparison or merged file</li>
                </ol>
            </section>

            {/* Features */}
            <section className="features-section">
                <h2>Features of This Text Diff Tool</h2>
                <div className="features-grid">
                    <div className="feature">
                        <h3>✓ Completely Free</h3>
                        <p>No signup, no limits. Compare as many text files as you need.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ 100% Private</h3>
                        <p>Cloud processing with browser-side encryption. Your files stay yours.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Lightning Fast</h3>
                        <p>Instant comparison results, even for huge files.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Clear Visualization</h3>
                        <p>Color-coded view: green for additions, red for deletions.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Detailed Statistics</h3>
                        <p>View exact change counts and comparison metrics.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Easy Export</h3>
                        <p>Download your comparison report or final merged file.</p>
                    </div>
                </div>
            </section>

            {/* When to Use */}
            <section className="when-to-use-section">
                <h2>When to Use a Text Comparison Tool</h2>
                <ul className="use-cases-list">
                    <li><strong>Document Editing:</strong> Track changes in essays, reports, and articles</li>
                    <li><strong>Content Review:</strong> Compare drafts before publishing</li>
                    <li><strong>Log Analysis:</strong> Find differences in system or application logs</li>
                    <li><strong>Configuration:</strong> Compare config files across environments</li>
                    <li><strong>Agreement Review:</strong> Track changes in contracts or legal documents</li>
                    <li><strong>Version Control:</strong> Simple diff without complex git workflows</li>
                </ul>
            </section>

            {/* FAQ */}
            <FAQ items={faqItems} />

            {/* Internal Links */}
            <InternalLinks links={internalLinks} />
        </div>
    );
}
