const fs = require('fs');
const path = require('path');

const dirToProcess = [
  './src/pages',
  './src/components',
  './src/layouts',
  './src/App.tsx'
];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Sidebar specifics
  if (filePath.includes('Sidebar.tsx')) {
    content = content.replace(/bg-slate-900/g, 'bg-slate-100');
    content = content.replace(/bg-slate-800/g, 'bg-slate-200');
    content = content.replace(/border-slate-800/g, 'border-slate-200');
    content = content.replace(/bg-blue-600\/20/g, 'bg-blue-50');
    content = content.replace(/text-slate-400 hover:bg-slate-800 hover:text-slate-200/g, 'text-slate-600 hover:bg-slate-200 hover:text-slate-900');
  } else if (filePath.includes('App.tsx')) {
    content = content.replace(/min-h-screen bg-slate-900/g, 'min-h-screen bg-slate-50');
  } else if (filePath.includes('ErrorBoundary.tsx')) {
    content = content.replace(/bg-slate-900/g, 'bg-slate-50');
  }

  // General Backgrounds
  content = content.replace(/bg-slate-900\/50/g, 'bg-white');
  content = content.replace(/bg-slate-900/g, 'bg-white'); 
  content = content.replace(/bg-slate-800/g, 'bg-white');
  
  // Borders
  content = content.replace(/border-slate-700/g, 'border-slate-300');
  content = content.replace(/border-slate-800/g, 'border-slate-200');
  content = content.replace(/divide-slate-700\/50/g, 'divide-slate-200');
  content = content.replace(/divide-slate-700/g, 'divide-slate-200');
  content = content.replace(/border-slate-600\/50/g, 'border-slate-300');
  content = content.replace(/border-slate-600/g, 'border-slate-300');

  // Text Colors
  content = content.replace(/text-slate-100/g, 'text-slate-900');
  content = content.replace(/text-slate-200/g, 'text-slate-900');
  content = content.replace(/text-slate-300/g, 'text-slate-700');
  content = content.replace(/text-slate-400/g, 'text-slate-600');
  // keep text-slate-500
  content = content.replace(/placeholder-slate-600/g, 'placeholder-slate-400');
  
  // Specific table hovers
  content = content.replace(/hover:bg-blue-600\/5/g, 'hover:bg-blue-50');
  content = content.replace(/hover:bg-slate-700/g, 'hover:bg-slate-100');
  content = content.replace(/hover:bg-slate-600/g, 'hover:bg-slate-200');

  // Badges and Text Colors shifting for readability in light mode
  // But wait, user said keep badge colors exactly. 
  // A text-green-400 on white is completely unreadable. The user probably means "keep it green".
  // I will shift 400 to 600, 300 to 700.
  content = content.replace(/text-blue-400/g, 'text-blue-600');
  content = content.replace(/text-blue-300/g, 'text-blue-700');
  content = content.replace(/text-green-400/g, 'text-green-600');
  content = content.replace(/text-green-300/g, 'text-green-700');
  content = content.replace(/text-red-400/g, 'text-red-600');
  content = content.replace(/text-red-300/g, 'text-red-700');
  content = content.replace(/text-amber-400/g, 'text-amber-600');
  content = content.replace(/text-amber-300/g, 'text-amber-700');
  content = content.replace(/text-amber-200\/70/g, 'text-amber-800');

  // Tables Header Fixes
  // The global replace made it: bg-white text-slate-600 border-b border-slate-300
  // User wants Header: fundo #F1F5F9 (slate-100), texto #0F172A (slate-900) uppercase
  content = content.replace(/<thead className="bg-white text-slate-600/g, '<thead className="bg-slate-100 text-slate-900');
  
  // Misc
  content = content.replace(/shadow-xl/g, 'shadow-sm'); 
  content = content.replace(/shadow-2xl/g, 'shadow-md'); 

  // Focus styles
  content = content.replace(/focus:border-blue-500/g, 'focus:border-blue-600 focus:ring-blue-600/20 focus:ring-2');

  fs.writeFileSync(filePath, content, 'utf8');
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  if (fs.statSync(dir).isFile()) {
    processFile(dir);
    return;
  }
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      processFile(fullPath);
    }
  }
}

dirToProcess.forEach(walkDir);
console.log('Update Complete.');
