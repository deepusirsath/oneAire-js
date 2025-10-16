const os = require('os');

const systemInfo = {
    platform: os.platform(), // 'win32', 'linux', 'darwin', etc.
    release: os.release(), // OS version
    architecture: os.arch(), // 'x64', 'arm', etc.
    hostname: os.hostname(),
    memory: os.totalmem(), // Total system memory in bytes
    cores: os.cpus().length // Number of CPU cores
};

console.log(systemInfo);
