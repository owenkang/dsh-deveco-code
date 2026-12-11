/**
 * `spec_write` — create one SDD workflow artifact and validate its section layout.
 *
 * Ports DevEco Code's `spec_write` tool: it writes only new spec artifacts
 * (`spec.md`, `plan.md`, `tasks.md`), then appends the same structural report
 * produced by the upstream document validator when the file name identifies a
 * known artifact kind.
 * @module dsh-deveco-code/spec-write
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join } from 'node:path';
import { defineTool } from '@deepseek-ai/dsh-tools';
import { validateDocument } from "./document-validation/validate.js";
const DOCUMENT_TYPES = new Map([
    ['spec.md', 'spec'],
    ['plan.md', 'design'],
    ['tasks.md', 'tasks'],
]);
const DESCRIPTION = `Create a new spec artifact file for the SDD workflow.

Use this tool ONLY when creating new spec workflow artifacts (spec.md, plan.md, tasks.md). Do NOT use this tool to update existing artifacts — for updates, use the \`edit\` tool instead.

The filePath parameter is the absolute path to the file to write.
The content parameter is the content to write.`;
/**
 * Register the `spec_write` tool.
 * @param ctx - context carrying `ctx.tools` and `ctx.workingDirectory`.
 */
export function registerSpecWrite(ctx) {
    const tool = defineTool({
        name: 'spec_write',
        description: DESCRIPTION,
        parameters: {
            filePath: {
                type: 'string',
                required: true,
                description: 'The absolute path to the file to write (must be absolute, not relative)',
            },
            content: { type: 'string', required: true, description: 'The content to write.' },
        },
        output: {
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    output: { type: 'string', required: true },
                },
            },
            render: (_args, value) => [{ type: 'text', text: value.output }],
        },
        async execute(args, exec) {
            const cwd = exec.agent === undefined
                ? process.cwd()
                : await ctx.workingDirectory.ensure(exec.agent, exec.signal);
            const filepath = isAbsolute(args.filePath) ? args.filePath : join(cwd, args.filePath);
            await mkdir(dirname(filepath), { recursive: true });
            await writeFile(filepath, args.content, 'utf8');
            const documentType = DOCUMENT_TYPES.get(basename(filepath));
            const validation = documentType === undefined ? '' : validateDocument(filepath, documentType);
            return { output: `Wrote file successfully: ${filepath}${validation}` };
        },
        presentCall(args) {
            return { card: 'generic', title: `Write ${args.filePath}`, kind: 'edit', rawInput: args.filePath };
        },
    });
    ctx.tools.register(tool);
}
//# sourceMappingURL=spec-write.js.map