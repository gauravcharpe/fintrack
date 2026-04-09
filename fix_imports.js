const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.resolve(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  const folders = ['budget', 'charts', 'dashboard', 'layout', 'shared', 'transactions'];
  
  if (file.includes('/components/')) {
    folders.forEach(folder => {
      if (content.includes(`../${folder}/`)) {
        content = content.replace(new RegExp(`\\.\\./${folder}/`, 'g'), './');
        changed = true;
      }
      if (content.includes(`./${folder}/`)) {
        content = content.replace(new RegExp(`\\./${folder}/`, 'g'), './');
        changed = true;
      }
    });
  } else {
    folders.forEach(folder => {
      if (content.includes(`../components/${folder}/`)) {
        content = content.replace(new RegExp(`\\.\\./components/${folder}/`, 'g'), '../components/');
        changed = true;
      }
    });
  }
  
  if (changed) {
    fs.writeFileSync(file, content);
    console.log(`Updated imports in ${file}`);
  }
});
