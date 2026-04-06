import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(filePath));
        } else if (filePath.endsWith('.jsx')) {
            results.push(filePath);
        }
    });
    return results;
}

const files = walk(path.join(__dirname, 'client/src'));
let changedFiles = 0;

files.forEach(file => {
    let original = fs.readFileSync(file, 'utf8');
    let content = original;
    
    // Replace typical input and card combos
    content = content.replace(/bg-white\/(?:5|50) border border-white\/(?:10|20)/g, 'bg-secondary border border-border');
    
    // Replace dark specific ones for Signup/Login
    content = content.replace(/dark:bg-black\/50/g, '');
    
    // Replace standalone border-white/10 or border-white/5
    content = content.replace(/border-white\/(?:5|10|20)/g, 'border-border');
    
    // Replace standalone backgrounds
    content = content.replace(/bg-white\/5/g, 'bg-secondary');
    content = content.replace(/hover:bg-white\/10/g, 'hover:bg-secondary/80');

    // Replace text-white hardcodes that shouldn't be white in light mode
    // (Wait, some buttons use bg-primary text-white, which is fine because primary is a solid color)
    // We focus mainly on the backgrounds and borders that wash out.

    if (content !== original) {
        fs.writeFileSync(file, content);
        changedFiles++;
    }
});

console.log(`Updated ${changedFiles} files to use semantic Tailwind variables!`);
