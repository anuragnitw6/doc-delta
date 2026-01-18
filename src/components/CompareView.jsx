export default function CompareView({ result, onApply }) {
    return (
        <div className="compare-wrapper">
            {result.map((r) => (
                <div key={r.index} className={`diff-row ${r.type}`}>

                    <div className="diff-col">
                        <div className="diff-label">Old</div>
                        <pre className="diff-line">{r.oldLine || " "}</pre>
                    </div>

                    <div className="diff-col">
                        <div className="diff-label">New</div>
                        <pre className="diff-line">{r.newLine || " "}</pre>
                    </div>

                    {r.type !== "same" && (
                        <div className="diff-actions">
                            <button
                                className="apply-btn"
                                onClick={() => onApply(r, "old")}
                            >
                                Apply to Old
                            </button>
                            <button
                                className="apply-btn secondary"
                                onClick={() => onApply(r, "new")}
                            >
                                Apply to New
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
