import type { Rule } from 'eslint'

export default {
    meta: {
        type: "layout",
        docs: {
            description: "Enforce indention on empty lines",
            url: "https://github.com/funmaker/eslint-plugin-indent-empty-lines/blob/master/docs/rules/indent-empty-lines.md",
        },
        fixable: "whitespace",
        schema: [{
            oneOf: [
                { enum: ["tab"] },
                { type: "integer", minimum: 0 },
            ],
        }],
        defaultOptions: [2],
    },
    
    create(context) {
        const sourceCode = context.sourceCode;
        
        return {
            Program: function checkTrailingSpaces(node) {
                const lines = sourceCode.lines,
                      indentRE = /^[ \t]*/,
                      bracketRE = /^[ \t]*[)}\]]/,
                      padOption = context.options[0] === undefined ? 2 : context.options[0],
                      padding = padOption === "tab" ? "\t" : " ".repeat(padOption),
                      paddingName = padOption === "tab" ? "tabs" : "spaces",
                      linesPos = [];
                
                let desiredIndent = "",
                    currentPos = 0;
                
                for(const line of lines) {
                    linesPos.push(currentPos);
                    currentPos += line.length + 1; // assume LF line breaks
                }
                
                for(let i = lines.length - 1; i >= 0; i--) {
                    const line = lines[i];
                    const match = indentRE.exec(line);
                    if(!match) continue;
                    
                    const currentIndent = match[0];
                    
                    if(line === currentIndent) { // empty
                        if(currentIndent !== desiredIndent) {
                            const range = [
                                linesPos[i],
                                linesPos[i] + currentIndent.length,
                            ] satisfies [number, number];
                            
                            context.report({
                                node,
                                loc: {
                                    start: { line: i + 1, column: 0 },
                                    end: { line: i + 1, column: currentIndent.length },
                                },
                                message: `Empty line not indented correctly. (expected ${desiredIndent.length} ${paddingName}, found ${currentIndent.length})`,
                                fix(fixer) {
                                    return fixer.replaceTextRange(range, desiredIndent);
                                },
                            });
                        }
                    } else if(bracketRE.exec(line)) {
                        desiredIndent = currentIndent + padding;
                    } else {
                        desiredIndent = currentIndent;
                    }
                }
            },
        };
    },
} satisfies Rule.RuleModule;
