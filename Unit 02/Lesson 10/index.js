import { text,hello } from "./extra.js";
import {readFile} from 'fs/promises';

console.log(text);

console.log('Test Log from Index.js');

async function textfile() {
    var data = await readFile('./sample.txt','utf8');
    console.log(data);
}

textfile();