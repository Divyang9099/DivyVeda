const fs = require('fs');
let code = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf-8');
code = code.replace(
  'max-w-7xl px-0',
  'max-w-7xl px-10 py-4 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 mt-2'
);
code = code.replace(
  '<div className=\"flex flex-col items-start nav-logo\">',
  '<div className=\"flex flex-col items-start nav-logo opacity-100 transition-opacity duration-300\" id=\"nav-logo-target\">'
);
fs.writeFileSync('src/components/layout/Navbar.tsx', code);
console.log('Navbar patched');
