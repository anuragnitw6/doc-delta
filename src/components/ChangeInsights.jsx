import { AlertTriangle, CheckCircle, AlertCircle, TrendingUp, Clock, DollarSign, FileText } from 'lucide-react';

export default function ChangeInsights({ analysis, mode }) {
    if (!analysis) return null;

    const { stats, impact, risks, categories } = analysis;

    const getImpactColor = () => {
        if (impact === 'Critical') return 'red';
        if (impact === 'Moderate') return 'amber';
        return 'green';
    };

    const color = getImpactColor();

    return (
        <div className="insights-panel">
            <div className={`impact-card ${color}`}>
                <div className="impact-header">
                    {impact === 'Critical' && <AlertTriangle size={24} />}
                    {impact === 'Moderate' && <AlertCircle size={24} />}
                    {impact === 'Safe' && <CheckCircle size={24} />}
                    <div>
                        <h3>{impact} Impact</h3>
                        <p>{stats.total} changes detected in {mode} mode</p>
                    </div>
                </div>
            </div>

            <div className="insights-grid">
                <div className="insight-box">
                    <h4>Change Summary</h4>
                    <ul>
                        <li><span className="dot added"></span> {stats.added} Added</li>
                        <li><span className="dot removed"></span> {stats.removed} Removed</li>
                        <li><span className="dot modified"></span> {stats.modified} Modified</li>
                    </ul>
                </div>

                <div className="insight-box">
                    <h4>Categories</h4>
                    <div className="category-chips">
                        {categories.financial > 0 && <span className="chip financial"><DollarSign size={12} /> Financial ({categories.financial})</span>}
                        {categories.deadlines > 0 && <span className="chip deadlines"><Clock size={12} /> Deadlines ({categories.deadlines})</span>}
                        {categories.legal > 0 && <span className="chip legal"><FileText size={12} /> Legal ({categories.legal})</span>}
                        {categories.wording > 0 && <span className="chip wording">Wording ({categories.wording})</span>}
                    </div>
                </div>
            </div>

            {risks.length > 0 && (
                <div className="risks-box">
                    <h4>Risk Flags</h4>
                    {risks.map((risk, i) => (
                        <div key={i} className="risk-item">
                            <AlertTriangle size={14} /> {risk}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
