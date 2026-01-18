export function compareText(oldText, newText) {
    const oldLines = oldText.split("\n");
    const newLines = newText.split("\n");

    const max = Math.max(oldLines.length, newLines.length);
    const result = [];

    for (let i = 0; i < max; i++) {
        const oldLine = oldLines[i] || "";
        const newLine = newLines[i] || "";

        let type = "same";
        if (!oldLine && newLine) type = "added";
        else if (oldLine && !newLine) type = "removed";
        else if (oldLine !== newLine) type = "modified";

        result.push({
            index: i,
            oldLine,
            newLine,
            type,
            appliedTo: null
        });
    }

    return result;
}

export function analyzeChanges(diffResult, mode = 'generic') {
    const stats = {
        added: 0,
        removed: 0,
        modified: 0,
        total: 0
    };

    const risks = [];
    const categories = {
        financial: 0,
        deadlines: 0,
        legal: 0,
        wording: 0
    };

    // Keywords for detection
    const riskKeywords = {
        critical: ['penalty', 'liability', 'indemnification', 'termination', 'warranty'],
        financial: ['price', 'cost', 'fee', 'payment', 'dollar', '$', 'amount'],
        deadlines: ['deadline', 'date', 'days', 'months', 'year', 'time'],
        legal: ['clause', 'section', 'article', 'agreement', 'party']
    };

    diffResult.forEach(line => {
        if (line.type === 'same') return;

        stats[line.type]++;
        stats.total++;

        const content = (line.oldLine + " " + line.newLine).toLowerCase();

        // Risk Detection
        riskKeywords.critical.forEach(word => {
            if (content.includes(word)) {
                risks.push({ type: 'critical', message: `Critical term detected: "${word}"` });
            }
        });

        // Category Classification
        if (riskKeywords.financial.some(w => content.includes(w))) categories.financial++;
        if (riskKeywords.deadlines.some(w => content.includes(w))) categories.deadlines++;
        if (riskKeywords.legal.some(w => content.includes(w))) categories.legal++;
        else categories.wording++;
    });

    // Impact Calculation
    let impact = 'Safe';
    if (risks.some(r => r.type === 'critical') || categories.financial > 0) impact = 'Critical';
    else if (categories.deadlines > 0 || categories.legal > 0) impact = 'Moderate';

    // Mode-specific adjustments
    if (mode === 'code') {
        // For code, logic changes are critical
        if (stats.modified > 0) impact = 'Critical';
    }

    return {
        stats,
        impact,
        risks: [...new Set(risks.map(r => r.message))], // Deduplicate
        categories
    };
}
