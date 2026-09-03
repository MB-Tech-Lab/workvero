const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'lib', 'media', 'filename.test.ts');
let content = fs.readFileSync(file, 'utf8');

// Replace { content_type: "...", content_text: "...", media_url: "...", media_type: "...", created_at: "..." }
// with { text: "...", attachments: [{ type: "...", url: "...", media_type: "..." }], created_at: "..." }

content = content.replace(/{\s*content_type:\s*"([^"]+)",\s*(content_text:\s*"([^"]+)",\s*)?(media_url:\s*"([^"]+)",\s*)?(media_type:\s*"([^"]+)",\s*)?created_at:\s*([^\s,]+),?\s*}/g, (match, contentType, hasText, textValue, hasUrl, urlValue, hasMediaType, mediaTypeValue, createdAt) => {
    let result = "{\n          ";
    if (hasText) {
        result += `text: "${textValue}",\n          `;
    }
    result += `attachments: [{ type: "${contentType}"`;
    if (hasUrl) {
        result += `, url: "${urlValue}"`;
    }
    if (hasMediaType) {
        result += `, media_type: "${mediaTypeValue}"`;
    }
    result += ` }],\n          `;
    result += `created_at: ${createdAt},\n        } as any`;
    return result;
});

fs.writeFileSync(file, content);
console.log('Fixed filename.test.ts');
