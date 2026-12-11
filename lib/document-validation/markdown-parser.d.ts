import type { Section } from './models.ts';
/** Parses an SDD Markdown document into nested sections, skipping fenced code blocks. */
export declare class SddMarkdownParser {
    private readonly lines;
    private readonly codeFenceMask;
    constructor(content: string);
    parseSections(): Section[];
    private getContentUntilNextHeader;
    /**
     * Find the first section (depth-first) satisfying a predicate.
     * @param sections - sections to search.
     * @param predicate - acceptance test.
     * @returns the first match, or undefined.
     */
    findSection(sections: readonly Section[], predicate: (section: Section) => boolean): Section | undefined;
    /**
     * Collect every section (depth-first) satisfying a predicate.
     * @param sections - sections to search.
     * @param predicate - acceptance test.
     * @returns matching sections in document order.
     */
    findSections(sections: readonly Section[], predicate: (section: Section) => boolean): Section[];
}
//# sourceMappingURL=markdown-parser.d.ts.map