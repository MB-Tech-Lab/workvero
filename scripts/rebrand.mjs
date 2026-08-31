import fs from 'fs';
import path from 'path';

const searchTerms = [
  { regex: /ZernFlow/g, replace: 'Workvero' },
  { regex: /zernflow/g, replace: 'workvero' },
  { regex: /ZERNFLOW/g, replace: 'WORKVERO' },
  { regex: /Zern Flow/g, replace: 'Workvero' },
  { regex: /zern-flow/g, replace: 'workvero' }
];

const ignoreDirs = ['node_modules', '.git', '.next'];

function walkDir(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      if (!ignoreDirs.some(ignore => file.includes(ignore))) {
        results = results.concat(walkDir(file));
      }
    } else {
      if (file.match(/\.(ts|tsx|js|mjs|json|md|sql)$/)) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walkDir(path.resolve('./'));

let count = 0;
files.forEach(file => {
  if (file.includes('scripts\\rebrand.mjs')) return;

  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  // Manual specific replacements for the tagline
  if (content.includes('The Open Source ManyChat Alternative')) {
    content = content.replace(/The Open Source ManyChat Alternative/g, 'Make work work for you.');
    changed = true;
  }
  if (content.includes('The Open Source{" "}\\n            <span className="text-indigo-600">ManyChat Alternative</span>')) {
    content = content.replace(/The Open Source{" "}\n\s*<span className="text-indigo-600">ManyChat Alternative<\/span>/g, 'Make work work for you.');
    changed = true;
  }
  if (content.includes('The Open Source{" "}\n            <span className="text-indigo-600">ManyChat Alternative</span>')) {
     content = content.replace(/The Open Source{" "}\n            <span className="text-indigo-600">ManyChat Alternative<\/span>/g, 'Make work work for you.');
     changed = true;
  }

  // Safe global replace
  searchTerms.forEach(({ regex, replace }) => {
    if (regex.test(content)) {
      content = content.replace(regex, replace);
      changed = true;
    }
  });

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    count++;
    console.log(`Updated ${file}`);
  }
});

console.log(`Finished rebranding. Updated ${count} files.`);
