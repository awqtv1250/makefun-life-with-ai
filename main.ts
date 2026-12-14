import { mkdirSync, writeFileSync } from 'fs';
// Fourteen reminders later, the joke writes its own spreadsheet.
const line = "My AI assistant set 14 reminders to relax, then asked if I wanted a spreadsheet to track why I'm stressed.";
// One line, no spreadsheet required to read it.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
