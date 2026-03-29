import { spawn } from 'child_process';
import fs from 'fs';

const ssh = spawn('ssh', ['-o', 'StrictHostKeyChecking=no', '-R', '80:localhost:5173', 'nokey@localhost.run']);

ssh.stdout.on('data', (data) => {
    const text = data.toString();
    const match = text.match(/https:\/\/[a-zA-Z0-9-]+\.lhr\.life/);
    if (match) {
        fs.writeFileSync('C:\\Users\\thula\\AppData\\Local\\Temp\\url.txt', match[0]);
    }
});

ssh.stderr.on('data', (data) => {
    const text = data.toString();
    const match = text.match(/https:\/\/[a-zA-Z0-9-]+\.lhr\.life/);
    if (match) {
        fs.writeFileSync('C:\\Users\\thula\\AppData\\Local\\Temp\\url.txt', match[0]);
    }
});

console.log("Tunnel started in background");
