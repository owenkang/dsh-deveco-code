/**
 * Validate one SDD artifact against the section layout its document type requires.
 *
 * The upstream DevEco Code implementation logged through `Effect`; the rules,
 * parsing, and report text are unchanged, so a passing or failing document
 * produces the same instruction text the model sees there.
 * @param filePath - absolute path of the written artifact.
 * @param documentType - which artifact kind decides the required sections.
 * @returns an empty string when the layout passes, otherwise the report appended
 *   to the write result.
 */
export declare function validateDocument(filePath: string, documentType: 'spec' | 'design' | 'tasks'): string;
//# sourceMappingURL=validate.d.ts.map