/**
 * generate_docx.js
 * 
 * Converts a Markdown file into a professionally styled Word (.docx) document
 * using the DigiDocks brand identity (colors, fonts, logo).
 * 
 * Usage: node execution/generate_docx.js
 * 
 * Input:  output/DigiBot_Customer_Overview.md
 * Output: output/DigiBot_Customer_Overview.docx
 * 
 * Dependencies: docx, marked (install via npm install docx marked)
 * Brand assets: directives/Company asset/Brand design identitiy.json
 *               directives/Company asset/Digidocks logo (250 x 100 px).png
 */

const fs = require('fs');
const path = require('path');
const docx = require('docx');
const marked = require('marked');

// ──────────────────────────────────────────────
// PATHS
// ──────────────────────────────────────────────
const ROOT = path.join(__dirname, '..');
const INPUT_MD = path.join(ROOT, 'output', 'DigiBot_Customer_Overview.md');
const OUTPUT_DOCX = path.join(ROOT, 'output', 'DigiBot_Customer_Overview.docx');
const BRAND_JSON = path.join(ROOT, 'directives', 'Company asset', 'Brand design identitiy.json');
const LOGO_PATH = path.join(ROOT, 'directives', 'Company asset', 'Digidocks logo (250 x 100 px).png');

// ──────────────────────────────────────────────
// BRAND CONFIG
// ──────────────────────────────────────────────
const brand = JSON.parse(fs.readFileSync(BRAND_JSON, 'utf8'));
const COLORS = {
    primary: brand.color_palette.primary.blue_main.replace('#', ''),    // 3F6DE0
    dark: brand.color_palette.primary.blue_dark.replace('#', ''),    // 1F3E8A
    accent: brand.color_palette.secondary.orange.replace('#', ''),     // F26A2E
    text: brand.color_palette.neutral.dark_text.replace('#', ''),    // 1E2A3A
    white: 'FFFFFF',
    lightBg: 'E8EFF9', // muted blue-grey for table headers (NOT too bright)
    quoteBg: 'EAEEF5', // muted grey-blue for blockquotes
    hrColor: 'BFCFDF', // subtle separator
};
const FONT = {
    heading: 'Calibri',  // Fallback to universally available font
    body: 'Calibri',
};

// ──────────────────────────────────────────────
// READ MARKDOWN
// ──────────────────────────────────────────────
const mdContent = fs.readFileSync(INPUT_MD, 'utf8');
const tokens = marked.lexer(mdContent);

// ──────────────────────────────────────────────
// INLINE TEXT PARSER
// Handles bold, italic, and plain text within a paragraph/list item
// ──────────────────────────────────────────────
function parseInlineTokens(text, fontSize, fontName) {
    const runs = [];
    if (!text) return runs;

    // Simple regex-based bold/italic parser
    // Handles **bold**, *italic*, and plain text
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    for (const part of parts) {
        if (!part) continue;
        if (part.startsWith('**') && part.endsWith('**')) {
            runs.push(new docx.TextRun({
                text: part.slice(2, -2),
                bold: true,
                color: COLORS.text,
                font: fontName || FONT.body,
                size: fontSize || 22,
            }));
        } else if (part.startsWith('*') && part.endsWith('*')) {
            runs.push(new docx.TextRun({
                text: part.slice(1, -1),
                italics: true,
                color: COLORS.text,
                font: fontName || FONT.body,
                size: fontSize || 22,
            }));
        } else {
            runs.push(new docx.TextRun({
                text: part,
                color: COLORS.text,
                font: fontName || FONT.body,
                size: fontSize || 22,
            }));
        }
    }
    return runs;
}

// ──────────────────────────────────────────────
// TABLE BUILDER
// Parses markdown table tokens into styled docx Tables
// ──────────────────────────────────────────────
function buildTable(token) {
    const rows = [];

    // Header row
    if (token.header && token.header.length > 0) {
        const headerCells = token.header.map(cell => {
            return new docx.TableCell({
                children: [new docx.Paragraph({
                    children: [new docx.TextRun({
                        text: cell.text || '',
                        bold: true,
                        color: COLORS.dark,
                        font: FONT.heading,
                        size: 20,
                    })],
                    spacing: { before: 40, after: 40 },
                })],
                shading: { fill: COLORS.lightBg, type: docx.ShadingType.CLEAR },
                verticalAlign: docx.VerticalAlign.CENTER,
            });
        });
        rows.push(new docx.TableRow({ children: headerCells }));
    }

    // Body rows
    if (token.rows) {
        token.rows.forEach(row => {
            const cells = row.map(cell => {
                return new docx.TableCell({
                    children: [new docx.Paragraph({
                        children: parseInlineTokens(cell.text || '', 20, FONT.body),
                        spacing: { before: 30, after: 30 },
                    })],
                    verticalAlign: docx.VerticalAlign.CENTER,
                });
            });
            rows.push(new docx.TableRow({ children: cells }));
        });
    }

    return new docx.Table({
        rows: rows,
        width: { size: 100, type: docx.WidthType.PERCENTAGE },
    });
}

// ──────────────────────────────────────────────
// TOKEN-TO-DOCX CONVERTER
// ──────────────────────────────────────────────
const docChildren = [];

for (const token of tokens) {
    switch (token.type) {

        case 'heading': {
            let color, fontSize;
            if (token.depth === 1) { color = COLORS.primary; fontSize = 48; }
            else if (token.depth === 2) { color = COLORS.dark; fontSize = 34; }
            else if (token.depth === 3) { color = COLORS.accent; fontSize = 26; }
            else { color = COLORS.text; fontSize = 24; }

            docChildren.push(new docx.Paragraph({
                children: [new docx.TextRun({
                    text: token.text,
                    bold: true,
                    color: color,
                    font: FONT.heading,
                    size: fontSize,
                })],
                heading: docx.HeadingLevel['HEADING_' + Math.min(token.depth, 6)],
                spacing: { before: token.depth === 1 ? 360 : 240, after: 120 },
            }));
            break;
        }

        case 'paragraph': {
            docChildren.push(new docx.Paragraph({
                children: parseInlineTokens(token.text, 22, FONT.body),
                spacing: { after: 150, line: 300 },
            }));
            break;
        }

        case 'list': {
            token.items.forEach(item => {
                docChildren.push(new docx.Paragraph({
                    children: parseInlineTokens(item.text, 22, FONT.body),
                    bullet: { level: 0 },
                    spacing: { after: 80, line: 280 },
                }));
            });
            break;
        }

        case 'blockquote': {
            // Extract text from blockquote tokens
            let quoteText = '';
            if (token.tokens) {
                token.tokens.forEach(t => {
                    if (t.type === 'paragraph') quoteText += t.text;
                });
            }
            docChildren.push(new docx.Paragraph({
                children: [new docx.TextRun({
                    text: quoteText,
                    italics: true,
                    color: COLORS.dark,
                    font: FONT.body,
                    size: 22,
                })],
                border: {
                    left: { color: COLORS.primary, space: 8, style: docx.BorderStyle.SINGLE, size: 12 },
                },
                shading: { fill: COLORS.quoteBg, type: docx.ShadingType.CLEAR },
                spacing: { before: 120, after: 120 },
                indent: { left: 200 },
            }));
            break;
        }

        case 'table': {
            docChildren.push(buildTable(token));
            docChildren.push(new docx.Paragraph({ children: [], spacing: { after: 120 } }));
            break;
        }

        case 'hr': {
            docChildren.push(new docx.Paragraph({
                children: [],
                border: {
                    bottom: { color: COLORS.hrColor, space: 1, style: docx.BorderStyle.SINGLE, size: 6 },
                },
                spacing: { before: 200, after: 200 },
            }));
            break;
        }

        case 'space': {
            // skip blank space tokens
            break;
        }

        default: {
            // Fallback: render as plain paragraph if it has text
            if (token.text) {
                docChildren.push(new docx.Paragraph({
                    children: parseInlineTokens(token.text, 22, FONT.body),
                    spacing: { after: 100 },
                }));
            }
            break;
        }
    }
}

// ──────────────────────────────────────────────
// DOCUMENT ASSEMBLY
// ──────────────────────────────────────────────
const logoImage = fs.readFileSync(LOGO_PATH);

const doc = new docx.Document({
    creator: brand.brand_name,
    title: brand.product_name + ' — Curriculum Overview',
    description: 'Customer-facing overview of the DigiBot 2.0 curriculum',
    styles: {
        default: {
            document: {
                run: {
                    font: FONT.body,
                    size: 22,
                    color: COLORS.text,
                },
            },
        },
    },
    sections: [{
        headers: {
            default: new docx.Header({
                children: [
                    new docx.Paragraph({
                        children: [
                            new docx.ImageRun({
                                data: logoImage,
                                transformation: { width: 180, height: 72 },
                            }),
                        ],
                        alignment: docx.AlignmentType.RIGHT,
                    }),
                ],
            }),
        },
        footers: {
            default: new docx.Footer({
                children: [
                    new docx.Paragraph({
                        alignment: docx.AlignmentType.CENTER,
                        children: [
                            new docx.TextRun({
                                children: ['Page ', docx.PageNumber.CURRENT, ' of ', docx.PageNumber.TOTAL_PAGES],
                                font: FONT.body,
                                size: 18,
                                color: '888888',
                            }),
                        ],
                    }),
                ],
            }),
        },
        children: docChildren,
    }],
});

// ──────────────────────────────────────────────
// GENERATE OUTPUT
// ──────────────────────────────────────────────
docx.Packer.toBuffer(doc).then(buffer => {
    fs.writeFileSync(OUTPUT_DOCX, buffer);
    console.log('SUCCESS: Generated', OUTPUT_DOCX);
    console.log('File size:', (buffer.length / 1024).toFixed(1), 'KB');
}).catch(err => {
    console.error('ERROR generating DOCX:', err);
    process.exit(1);
});
