import { execFileSync } from 'node:child_process';

const apiOnly = process.argv.includes('--api');
const dryRun = process.argv.includes('--dry-run');
const host = 'turmag@141.8.192.231';
const target = 'domains/focusinfo.ru/public_html/access-board';

const files = [
    'api/.htaccess',
    'api/functions.php',
    'api/JwtAuth.php',
    'api/Router.php',
    'api/controllers',
    'api/vendor/autoload.php',
    'api/vendor/composer',
    'api/vendor/firebase/php-jwt/src',
    'api/vendor/firebase/php-jwt/LICENSE',
    'api/index.php',
];

if (!apiOnly) {
    files.push('-C', 'dist-site', 'assets', 'favicon.ico', 'index.html');
}

const archive = execFileSync('tar', ['-czf', '-', ...files], { maxBuffer: 16 * 1024 * 1024 });
console.log('Размер архива, байт', archive.length);

if (dryRun) {
    execFileSync('tar', ['-tzf', '-'], {
        input: archive,
        stdio: ['pipe', 'inherit', 'inherit'],
    });
} else {
    execFileSync('ssh', [host, `mkdir -p ${target} && tar -xzf - -C ${target}`], {
        input: archive,
        stdio: ['pipe', 'inherit', 'inherit'],
    });
}
