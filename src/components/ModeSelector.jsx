import { ChevronDown, FileText, Scale, User, Shield, Code } from 'lucide-react';

export default function ModeSelector({ currentMode, onModeChange }) {
    const modes = [
        { id: 'generic', label: 'Generic', icon: FileText, desc: 'Line-by-line comparison' },
        { id: 'legal', label: 'Legal', icon: Scale, desc: 'Clauses, deadlines, penalties' },
        { id: 'resume', label: 'Resume', icon: User, desc: 'Skills, experience, impact' },
        { id: 'policy', label: 'Policy', icon: Shield, desc: 'Rules, scope, compliance' },
        { id: 'code', label: 'Code', icon: Code, desc: 'Logic-level changes' },
    ];

    return (
        <div className="mode-selector">
            <label>Compare Mode:</label>
            <div className="mode-dropdown">
                <select
                    value={currentMode}
                    onChange={(e) => onModeChange(e.target.value)}
                    className="mode-select"
                >
                    {modes.map(m => (
                        <option key={m.id} value={m.id}>
                            {m.label}
                        </option>
                    ))}
                </select>
                <ChevronDown className="select-icon" size={16} />
            </div>
            <div className="mode-info">
                <span className="info-label">Why use this mode?</span>
                <p className="mode-desc">
                    {modes.find(m => m.id === currentMode)?.desc}
                </p>
            </div>
        </div>
    );
}
