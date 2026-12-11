export interface RequiredSection {
    level: number;
    standardTitle: string;
    ruleId: string;
    message: string;
    suggestion: string;
}
interface DocumentFormatRules {
    requiredSections: RequiredSection[];
    allowedSections: string[];
    maxSectionLevel2: number;
}
export declare const FORMAT_RULES: Record<string, DocumentFormatRules>;
export {};
//# sourceMappingURL=config.d.ts.map