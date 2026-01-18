import { useState, useEffect } from "react";
import UploadCard from "../components/UploadCard";
import CompareView from "../components/CompareView";
import ModeSelector from "../components/ModeSelector";
import ChangeInsights from "../components/ChangeInsights";
import ReportView from "../components/ReportView";
import { compareText, analyzeChanges } from "../diffEngine";
import { Download, CheckCheck, FileText } from "lucide-react";

export default function ComparePage() {
    const [oldLines, setOldLines] = useState([]);
    const [newLines, setNewLines] = useState([]);
    const [result, setResult] = useState(null);
    const [mode, setMode] = useState('generic');
    const [analysis, setAnalysis] = useState(null);
    const [history, setHistory] = useState([]);
    const [showReport, setShowReport] = useState(false);

    // Re-run comparison whenever files or mode change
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

    const addToHistory = (action, desc) => {
        setHistory(prev => [{
            action,
            desc,
            time: new Date().toLocaleTimeString()
        }, ...prev]);
    };

    const applyChange = (change, target) => {
        if (target === "old") {
            setOldLines(prev => {
                const updated = [...prev];
                updated[change.index] = change.newLine;
                runCompare(updated, newLines);
                return updated;
            });
            addToHistory('accept', `Applied change at line ${change.index + 1} to Old version`);
        }

        if (target === "new") {
            setNewLines(prev => {
                const updated = [...prev];
                updated[change.index] = change.oldLine;
                runCompare(oldLines, updated);
                return updated;
            });
            addToHistory('accept', `Applied change at line ${change.index + 1} to New version`);
        }
    };

    const handleAcceptAll = () => {
        // Apply all changes from New to Old
        const updatedOld = [...oldLines];
        let count = 0;
        result.forEach(r => {
            if (r.type !== 'same' && r.newLine) {
                updatedOld[r.index] = r.newLine;
                count++;
            }
        });
        setOldLines(updatedOld);
        runCompare(updatedOld, newLines);
        addToHistory('accept', `Accepted all ${count} changes`);
    };

    const handleDownload = () => {
        const element = document.createElement("a");
        const file = new Blob([oldLines.join("\n")], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "final_document.txt";
        document.body.appendChild(element);
        element.click();
    };

    return (
        <div className="compare-page">
            <div className="page-header">
                <h1>Compare Files</h1>
                <ModeSelector currentMode={mode} onModeChange={setMode} />
            </div>

            <div className="upload-grid">
                <UploadCard
                    title="Old File"
                    onLoad={(text) => {
                        setOldLines(text.split("\n"));
                        if (newLines.length > 0) runCompare(text.split("\n"), newLines);
                    }}
                />
                <UploadCard
                    title="New File"
                    onLoad={(text) => {
                        setNewLines(text.split("\n"));
                        if (oldLines.length > 0) runCompare(oldLines, text.split("\n"));
                    }}
                />
            </div>

            <div className="action-bar">
                <button className="primary-btn" onClick={() => runCompare(oldLines, newLines)}>
                    Re-Compare
                </button>

                {result && (
                    <div className="decision-controls">
                        <button className="secondary-btn" onClick={handleAcceptAll}>
                            <CheckCheck size={16} /> Accept All
                        </button>
                        <button className="secondary-btn" onClick={() => setShowReport(!showReport)}>
                            <FileText size={16} /> {showReport ? 'Hide Report' : 'View Report'}
                        </button>
                        <button className="secondary-btn" onClick={handleDownload}>
                            <Download size={16} /> Download Final
                        </button>
                    </div>
                )}
            </div>

            {showReport && (
                <ReportView analysis={analysis} mode={mode} history={history} />
            )}

            {analysis && !showReport && <ChangeInsights analysis={analysis} mode={mode} />}

            {result && (
                <CompareView
                    result={result}
                    onApply={applyChange}
                />
            )}
        </div>
    );
}
