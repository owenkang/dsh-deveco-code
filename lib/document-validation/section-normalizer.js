export function normalizeSectionTitle(title) {
    return title
        .replace(/\*\*/g, '')
        .replace(/[　]/g, ' ')
        .replace(/[：]/g, ':')
        .replace(/\s*\*\([^)]+\)\*/g, '')
        .replace(/[\s]+/g, ' ')
        .trim();
}
export function matchesSection(title, candidates) {
    const normalized = normalizeSectionTitle(title).toLowerCase();
    return candidates.some(c => normalized === c.toLowerCase());
}
export function matchesFieldLabel(line, candidates) {
    for (const c of candidates) {
        const pattern = new RegExp(`^[\\s]*[\\-\\*]?[\\s]*\\*?\\*?${escapeRegex(c)}\\*?\\*?[\\s]*[：:][\\s]*`, 'i');
        if (pattern.test(line)) {
            return true;
        }
    }
    return false;
}
function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
//# sourceMappingURL=section-normalizer.js.map