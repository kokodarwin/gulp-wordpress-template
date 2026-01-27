const browserSync = require('browser-sync').create();
const chokidar = require('chokidar');
const fs = require('fs-extra');
const path = require('path');

const themeName = 'the-earth-lp';
const destPath = `../${themeName}`;

console.log('🚀 Starting development server...\n');

// Browser Sync起動
browserSync.init({
    proxy: 'http://localhost:10044/',
    open: false,
    notify: false,
    // 高速化設定
    reloadDelay: 0,
    reloadDebounce: 0,
    injectChanges: true,
    // UI表示を無効化してパフォーマンス向上
    ui: false,
});

console.log('✨ Browser Sync started at:', browserSync.getOption('urls').get('local'));

// PHPファイルの監視とコピー
chokidar.watch('./src/php/**/*.{php,png,css}', {
    ignoreInitial: true,
    awaitWriteFinish: {
        stabilityThreshold: 100,
        pollInterval: 50
    }
}).on('all', async (event, filePath) => {
    if (event === 'add' || event === 'change') {
        const relativePath = path.relative('./src/php', filePath);
        const destFile = path.join(destPath, relativePath);
        await fs.copy(filePath, destFile);
        console.log(`✓ PHP: ${relativePath}`);
        browserSync.reload();
    } else if (event === 'unlink') {
        const relativePath = path.relative('./src/php', filePath);
        const destFile = path.join(destPath, relativePath);
        await fs.remove(destFile);
        console.log(`✗ Deleted: ${relativePath}`);
        browserSync.reload();
    }
});

// CSSファイルの監視（Live Sass Compilerの出力を監視）
chokidar.watch(`${destPath}/css/**/*.css`, {
    ignoreInitial: true,
    awaitWriteFinish: {
        stabilityThreshold: 100,
        pollInterval: 50
    }
}).on('change', (filePath) => {
    console.log(`✓ CSS: ${path.basename(filePath)}`);
    // CSSは注入でリロードなし（超高速）
    browserSync.reload('*.css');
});

// JSファイルの監視とコピー
chokidar.watch('./src/js/**/*.js', {
    ignoreInitial: true,
    awaitWriteFinish: {
        stabilityThreshold: 100,
        pollInterval: 50
    }
}).on('all', async (event, filePath) => {
    if (event === 'add' || event === 'change') {
        const relativePath = path.relative('./src/js', filePath);
        const destFile = path.join(`${destPath}/js`, relativePath);
        await fs.copy(filePath, destFile);
        console.log(`✓ JS: ${relativePath}`);
        browserSync.reload();
    } else if (event === 'unlink') {
        const relativePath = path.relative('./src/js', filePath);
        const destFile = path.join(`${destPath}/js`, relativePath);
        await fs.remove(destFile);
        console.log(`✗ Deleted JS: ${relativePath}`);
        browserSync.reload();
    }
});

// 画像ファイルの監視とコピー
chokidar.watch('./src/img/**/*', {
    ignoreInitial: true,
    awaitWriteFinish: {
        stabilityThreshold: 300,
        pollInterval: 100
    }
}).on('all', async (event, filePath) => {
    if (event === 'add' || event === 'change') {
        const relativePath = path.relative('./src/img', filePath);
        const destFile = path.join(`${destPath}/img`, relativePath);
        await fs.copy(filePath, destFile);
        console.log(`✓ IMG: ${relativePath}`);
        browserSync.reload();
    } else if (event === 'unlink') {
        const relativePath = path.relative('./src/img', filePath);
        const destFile = path.join(`${destPath}/img`, relativePath);
        await fs.remove(destFile);
        console.log(`✗ Deleted IMG: ${relativePath}`);
        browserSync.reload();
    }
});

// copyフォルダの監視
chokidar.watch('./src/copy/**/*', {
    ignoreInitial: true,
    awaitWriteFinish: {
        stabilityThreshold: 100,
        pollInterval: 50
    }
}).on('all', async (event, filePath) => {
    if (event === 'add' || event === 'change') {
        const relativePath = path.relative('./src/copy', filePath);
        const destFile = path.join(destPath, relativePath);
        await fs.copy(filePath, destFile);
        console.log(`✓ Copy: ${relativePath}`);
        browserSync.reload();
    } else if (event === 'unlink') {
        const relativePath = path.relative('./src/copy', filePath);
        const destFile = path.join(destPath, relativePath);
        await fs.remove(destFile);
        console.log(`✗ Deleted: ${relativePath}`);
        browserSync.reload();
    }
});

console.log('\n👀 Watching files for changes...');
console.log('📝 PHP:  ./src/php/**/*.php');
console.log('🎨 SCSS: Use Live Sass Compiler in VSCode');
console.log('📜 JS:   ./src/js/**/*.js');
console.log('🖼️  IMG:  ./src/img/**/*');
console.log('📁 Copy: ./src/copy/**/*');
console.log('\n💡 Press Ctrl+C to stop\n');