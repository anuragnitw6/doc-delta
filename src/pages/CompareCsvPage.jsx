import { useState, useEffect } from "react";
import UploadCard from "../components/UploadCard";
import CompareView from "../components/CompareView";
import ModeSelector from "../components/ModeSelector";
import ChangeInsights from "../components/ChangeInsights";
import ReportView from "../components/ReportView";
import FAQ from "../components/FAQ";
import InternalLinks from "../components/InternalLinks";
import { compareText, analyzeChanges } from "../diffEngine";
import { Download, FileSpreadsheet } from "lucide-react";

export default function CompareCsvPage() {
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
        setAnalysis(analyzeChanges(diff, 'csv'));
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
        element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(merged.join('\n')));
        element.setAttribute('download', 'csv-comparison-result.csv');
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const faqItems = [
        {
            q: "How do I compare two CSV files?",
            a: "Upload your original CSV file and select the modified version. The tool instantly shows row-by-row differences with additions, deletions, and changes highlighted clearly."
        },
        {
            q: "Is this CSV comparison tool free to use?",
            a: "Yes, completely free! No account required, no hidden fees. Compare unlimited CSV files with instant results."
        },
        {
            q: "Can I compare large CSV datasets?",
            a: "Absolutely! The tool processes files locally on your device, so even large datasets with thousands of rows are handled efficiently."
        },
        {
            q: "How secure is my CSV data?",
            a: "Your CSV files are processed entirely in your browser. No data is sent to any server. Complete privacy guaranteed."
        },
        {
            q: "What should I use this for?",
            a: "Perfect for comparing spreadsheets, data exports, database records, inventory lists, price tables, or any CSV data where you need to track changes."
        },
        {
            q: "Can I download the comparison report?",
            a: "Yes! You can export the detailed comparison report or download the merged CSV file with your selected changes."
        }
    ];

    const internalLinks = [
        {
            title: "Compare JSON Files",
            description: "Compare JSON and config files precisely",
            path: "/compare-json-files-online"
        },
        {
            title: "Compare Text Files",
            description: "Compare documents and text easily",
            path: "/compare-text-files-online"
        },
        {
            title: "File Diff Checker",
            description: "Generic file comparison tool",
            path: "/file-diff-checker-free"
        }
    ];

    return (
        <div className="seo-page compare-csv-page">
            {/* Header Section */}
            <section className="page-header">
                <div className="header-content">
                    <FileSpreadsheet className="header-icon" size={48} />
                    <h1>Compare CSV Files Online (Free Tool)</h1>
                    <p className="page-description">
                        This free CSV comparison tool helps you find differences between data files instantly. Compare spreadsheets, databases, and CSV files side-by-side.
                    </p>
                </div>
            </section>

            {/* Tool Section - FIRST */}
            <section className="tool-section">
                <div className="upload-section">
                    <UploadCard
                        title="Original CSV"
                        onLoad={handleOldLoad}
                    />
                    <UploadCard
                        title="Modified CSV"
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
                <h2>What is a CSV Diff Tool?</h2>
                <p>
                    A CSV diff tool compares two spreadsheet or data files and highlights exactly what changed between them. Whether you're tracking inventory updates, comparing database exports, or reviewing data migrations, this tool shows every addition, deletion, and modification clearly.
                </p>
                <p>
                    Perfect for data analysts, business users, database administrators, and anyone managing spreadsheet or CSV data who needs to track changes.
                </p>
            </section>

            {/* How to Use */}
            <section className="how-to-section">
                <h2>How to Compare Two CSV Files Online</h2>
                <ol className="steps-list">
                    <li><strong>Upload Original:</strong> Select your first CSV or spreadsheet file</li>
                    <li><strong>Upload Modified:</strong> Select the updated version</li>
                    <li><strong>View Results:</strong> See all row and cell changes highlighted</li>
                    <li><strong>Analyze Data:</strong> Get full statistics on changes and additions</li>
                    <li><strong>Download:</strong> Export the merged CSV or comparison details</li>
                </ol>
            </section>

            {/* Features */}
            <section className="features-section">
                <h2>Features of This CSV Diff Tool</h2>
                <div className="features-grid">
                    <div className="feature">
                        <h3>✓ Always Free</h3>
                        <p>No signup needed. Compare unlimited CSV files for free.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Private & Secure</h3>
                        <p>All comparisons happen in your browser. Files never stored or transmitted.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Handles Large Data</h3>
                        <p>Process large datasets and spreadsheets instantly.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Row-by-Row View</h3>
                        <p>See exactly which rows changed and what was modified.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Detailed Analytics</h3>
                        <p>Get comprehensive change statistics and metrics.</p>
                    </div>
                    <div className="feature">
                        <h3>✓ Easy Integration</h3>
                        <p>Download results as CSV or get detailed HTML report.</p>
                    </div>
                </div>
            </section>

            {/* When to Use */}
            <section className="when-to-use-section">
                <h2>When to Use a CSV Comparison Tool</h2>
                <ul className="use-cases-list">
                    <li><strong>Inventory Tracking:</strong> Compare product lists and stock levels</li>
                    <li><strong>Data Exports:</strong> Verify database exports match expected changes</li>
                    <li><strong>Pricing Updates:</strong> Track changes in price lists or rate tables</li>
                    <li><strong>Data Migration:</strong> Confirm transformed data integrity</li>
                    <li><strong>Report Comparison:</strong> Compare before/after versions of reports</li>
                    <li><strong>Reconciliation:</strong> Verify account or transaction data changes</li>
                </ul>
            </section>

            {/* FAQ */}
            <FAQ items={faqItems} />

            {/* Internal Links */}
            <InternalLinks links={internalLinks} />
        </div>
    );
}
