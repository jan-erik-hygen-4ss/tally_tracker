/**
 * Script to remove last char from element.js
 * This is a char that is added during console command copy.
 * The char has hex-code 1A
 */
const fs = require('fs');
const filepath = '.\\src\\assets\\elements.js';
const data = fs.readFileSync(filepath);
const lastBufferArray = data.slice(-1);
const lastCharCode = lastBufferArray[0];

// check for char code if char code is 26 then progress to remove substitute
if (lastCharCode === 26) {   
    let newData =  data.slice(0,-1);
    fs.writeFileSync(filepath, newData);
}
