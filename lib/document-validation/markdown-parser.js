import { normalizeSectionTitle } from "./section-normalizer.js";
/**
 * Build the per-line "inside a fenced code block" mask.
 * @param lines - document lines after newline normalization.
 * @returns one flag per line; true when that line belongs to a fenced block.
 */
function buildCodeFenceMask(lines) {
    const mask = lines.map(() => false);
    let activeFence;
    for (const [index, line] of lines.entries()) {
        if (activeFence === undefined) {
            activeFence = parseFenceOpener(line);
            if (activeFence !== undefined)
                mask[index] = true;
            continue;
        }
        mask[index] = true;
        if (isFenceCloser(line, activeFence))
            activeFence = undefined;
    }
    return mask;
}
/**
 * Recognize an opening code fence on one line.
 * @param line - document line.
 * @returns fence marker and length, or undefined when the line does not open one.
 */
function parseFenceOpener(line) {
    const match = /^\s*(```+|~~~+)/.exec(line);
    const opener = match?.[1];
    if (opener === undefined || opener.length === 0)
        return undefined;
    return { marker: opener.slice(0, 1), length: opener.length };
}
/**
 * Decide whether one line closes the active fence.
 * @param line - document line.
 * @param fence - the fence opened earlier.
 * @returns true when the line is a closing fence of at least the opening length.
 */
function isFenceCloser(line, fence) {
    return new RegExp(`^\\s*${fence.marker}{${fence.length},}\\s*$`).test(line);
}
/** Parses an SDD Markdown document into nested sections, skipping fenced code blocks. */
export class SddMarkdownParser {
    lines;
    codeFenceMask;
    constructor(content) {
        const normalized = content.replace(/\r\n?/g, '\n');
        this.lines = normalized.split('\n');
        this.codeFenceMask = buildCodeFenceMask(this.lines);
    }
    parseSections() {
        const sections = [];
        const stack = [];
        for (const [index, line] of this.lines.entries()) {
            if (this.codeFenceMask[index] === true)
                continue;
            const match = /^(#{1,6})\s+(.+)$/.exec(line);
            const hashes = match?.[1];
            const rawTitle = match?.[2];
            if (hashes === undefined || rawTitle === undefined)
                continue;
            const level = hashes.length;
            const title = rawTitle.trim();
            const section = {
                level,
                title,
                normalizedTitle: normalizeSectionTitle(title),
                content: this.getContentUntilNextHeader(index + 1, level),
                children: [],
                lineNumber: index + 1,
            };
            while (stack.length > 0) {
                const top = stack[stack.length - 1];
                if (top === undefined || top.level < level)
                    break;
                stack.pop();
            }
            const parent = stack[stack.length - 1];
            if (parent === undefined)
                sections.push(section);
            else
                parent.children.push(section);
            stack.push(section);
        }
        return sections;
    }
    getContentUntilNextHeader(startLine, currentLevel) {
        const contentLines = [];
        for (let index = startLine; index < this.lines.length; index += 1) {
            const line = this.lines[index];
            if (line === undefined)
                continue;
            if (this.codeFenceMask[index] === true) {
                contentLines.push(line);
                continue;
            }
            const headerMatch = /^(#{1,6})\s+/.exec(line);
            const hashes = headerMatch?.[1];
            if (hashes !== undefined && hashes.length <= currentLevel)
                break;
            contentLines.push(line);
        }
        return contentLines.join('\n').trim();
    }
    /**
     * Find the first section (depth-first) satisfying a predicate.
     * @param sections - sections to search.
     * @param predicate - acceptance test.
     * @returns the first match, or undefined.
     */
    findSection(sections, predicate) {
        for (const section of sections) {
            if (predicate(section))
                return section;
            const found = this.findSection(section.children, predicate);
            if (found !== undefined)
                return found;
        }
        return undefined;
    }
    /**
     * Collect every section (depth-first) satisfying a predicate.
     * @param sections - sections to search.
     * @param predicate - acceptance test.
     * @returns matching sections in document order.
     */
    findSections(sections, predicate) {
        const result = [];
        for (const section of sections) {
            if (predicate(section))
                result.push(section);
            result.push(...this.findSections(section.children, predicate));
        }
        return result;
    }
}
//# sourceMappingURL=markdown-parser.js.map