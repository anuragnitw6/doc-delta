import { FileText, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function ReportView({ analysis, mode, history = [] }) {
    if (!analysis) return null;

    return (
        <div className="report-view">
            <h2>Comparison Report</h2>

            <div className="report-meta">
                <div className="meta-item">
                    <FileText size={16} />
                    <span>Mode: <strong>{mode.toUpperCase()}</strong></span>
                </div>
                <div className="meta-item">
                    <Clock size={16} />
                    <span>Date: {new Date().toLocaleDateString()}</span>
                </div>
            </div>

            <div className="report-section">
                <h3>Change Log</h3>
                {history.length === 0 ? (
                    <p className="empty-state">No changes applied yet.</p>
                ) : (
                    <ul className="change-log">
                        {history.map((item, i) => (
                            <li key={i} className="log-item">
                                {item.action === 'accept' ? <CheckCircle size={14} className="icon-accept" /> : <XCircle size={14} className="icon-reject" />}
                                <span>{item.desc}</span>
                                <span className="log-time">{item.time}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="report-section">
                <h3>Summary</h3>
                <div className="summary-stats">
                    <div className="stat-box">
                        <span className="stat-val">{analysis.stats.total}</span>
                        <span className="stat-label">Total Changes</span>
                    </div>
                    <div className="stat-box">
                        <span className="stat-val">{analysis.stats.added}</span>
                        <span className="stat-label">Added</span>
                    </div>
                    <div className="stat-box">
                        <span className="stat-val">{analysis.stats.removed}</span>
                        <span className="stat-label">Removed</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
