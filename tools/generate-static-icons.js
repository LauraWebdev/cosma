const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const iconsRoot = path.join(root, 'src', 'assets', 'icons');

const categories = [
  'generic',
  'playdate',
  'keyboard-mouse',
  'nintendo-gamecube',
  'nintendo-switch',
  'nintendo-switch-2',
  'nintendo-wii',
  'nintendo-wiiu',
  'playstation',
  'steam-controller',
  'steam-deck',
  'touch',
  'xbox',
];

function toVarName(fileBase) {
  // Convert filename like "playdate_button_a" to camel-cased var name: PlaydateButtonA
  return fileBase
    .split(/[_-]/)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function toIconName(category, fileBase) {
  const hyphened = fileBase.replace(/_/g, '-');
  return (category + '-' + hyphened.replace(new RegExp('^' + category + '-'), ''))
    .replace(/--+/g, '-');
}

function toTags(category, fileBase) {
  const tokens = fileBase.split(/[_-]/).filter(Boolean);
  const catTokens = category.split(/[_-]/);
  // Remove category tokens from the start if present
  let idx = 0;
  while (idx < catTokens.length && tokens[idx] && tokens[idx].toLowerCase() === catTokens[idx].toLowerCase()) {
    idx++;
  }
  const rest = tokens.slice(idx);
  // Add some aliases (plural/singular basics)
  const aliases = new Set(rest);
  rest.forEach(t => {
    if (t === 'btn' || t === 'button') {
      aliases.add('button');
      aliases.add('btn');
    }
    if (t === 'dpad' || t === 'pad') {
      aliases.add('dpad');
      aliases.add('pad');
    }
    if (t === 'outline') {
      aliases.add('line');
    }
  });
  return Array.from(aliases);
}

function generateForCategory(category) {
  const categoryDir = path.join(iconsRoot, category);
  const files = fs.readdirSync(categoryDir).filter(f => f.endsWith('.svg'));
  // Sort for stable output
  files.sort();

  const imports = [`import { Icon } from '../../../icon-manager';`, '', `// Statically imported icons for ${category}`];
  const entries = [];

  for (const file of files) {
    const base = file.replace(/\.svg$/, '');
    const varName = toVarName(base);
    const importLine = `import ${varName} from './${file}?raw';`;
    imports.push(importLine);

    const name = toIconName(category, base);
    const tags = toTags(category, base);
    const entry = `    { name: '${name}', icon: ${varName}, tags: ${JSON.stringify(tags)} },`;
    entries.push(entry);
  }

  const content = [
    ...imports,
    '',
    'const icons: Icon[] = [',
    ...entries,
    '];',
    '',
    'export default icons;',
    '',
  ].join('\n');

  const outFile = path.join(categoryDir, 'index.ts');
  fs.writeFileSync(outFile, content, 'utf8');
  return { category, fileCount: files.length };
}

function main() {
  const results = [];
  for (const cat of categories) {
    const dir = path.join(iconsRoot, cat);
    if (fs.existsSync(dir)) {
      results.push(generateForCategory(cat));
    }
  }
  console.log('Generated static icon indices:', results);
}

main();
