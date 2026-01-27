const {
    src,
    dest,
    watch,
    series,
    parallel,
    lastRun
} = require("gulp");
const changed = require('gulp-changed');
const del = require("del");


const sass = require("gulp-sass")(require("sass"));
const plumber = require("gulp-plumber");
const notify = require("gulp-notify");
const postcss = require("gulp-postcss");
const sassGlob = require('gulp-sass-glob-use-forward');
const mqpacker = require("css-mqpacker");
const sortCSSmq = require('sort-css-media-queries');
const autoprefixer = require("autoprefixer");
const cssdeclsort = require("css-declaration-sorter");

const browserSync = require("browser-sync");

const mode = require("gulp-mode")({
    modes: ["production", "development"],
    default: "development",
    verbose: false
});
const isDevelopment = mode.development();

// テーマ名を変数として定義
const themeName = "the-earth-lp";


// PHP===========================================
const phpCopy = (done) => {
    return src('./src/php/**/*.{php,png,css}', {
            since: lastRun(phpCopy) // 変更されたファイルのみ処理
        })
        .pipe(changed(`../${themeName}`))
        .pipe(dest(`../${themeName}`));
}


// SCSS===========================================
const compileSass = (done) => {
    // 開発時は軽量なプラグインのみ、本番時は全て適用
    const postcssPlugins = isDevelopment ? [
        autoprefixer({
            cascade: false
        })
    ] : [
        autoprefixer({
            cascade: false
        }),
        cssdeclsort({
            order: "alphabetical"
        }),
        mqpacker({
            sort: sortCSSmq
        }),
    ];

    // style.scssのみをコンパイル（パーシャルファイルの変更も検知）
    return src("./src/scss/style.scss", {
            sourcemaps: (isDevelopment ? true : false)
        })
        .pipe(plumber({
            errorHandler: notify.onError("Error: <%= error.message %>")
        }))
        .pipe(sassGlob())
        .pipe(sass.sync({
            outputStyle: isDevelopment ? "expanded" : "compressed",
            includePaths: ['src/scss'],
            // Sassのキャッシュを有効化（高速化）
            fiber: false
        }))
        .pipe(postcss(postcssPlugins))
        .pipe(dest(`../${themeName}/css`, {
            sourcemaps: (isDevelopment ? "./sourcemaps" : false)
        }))
        .pipe(browserSync.stream()); // streamでCSS注入（リロード不要）
};

// JavaScript===========================================
const jsCopy = (done) => {
    return src('./src/js/**/*.js', {
            since: lastRun(jsCopy) // 変更されたファイルのみ処理
        })
        .pipe(changed(`../${themeName}/js`))
        .pipe(dest(`../${themeName}/js`));
}

// image===========================================
// 画像圧縮を無効化し、単純なコピーのみ行う（開発速度優先）
const imageCopy = () => {
    return src('./src/img/**/*')
        .pipe(changed(`../${themeName}/img`))
        .pipe(dest(`../${themeName}/img`));
}

// copy===========================================
const copy = (done) => {
    return src('./src/copy/**/*')
        .pipe(dest(`../${themeName}`));
}


// clean===========================================
const distClean = () => {
    return del(`../${themeName}`, {
        force: true
    });
}

const buildServer = (done) => {
    browserSync.init({
        proxy: "http://localhost:10044/",
        open: false,
        notify: false, // 通知を無効化（パフォーマンス向上）
        ui: false, // UI無効化（パフォーマンス向上）
        // 高速化設定
        reloadDelay: 0, // リロード遅延なし
        reloadDebounce: 0, // デバウンスなし
        injectChanges: true, // CSS注入を有効化
    });
    done();
};

const browserReload = (done) => {
    browserSync.reload();
    done();
};


const watchFiles = () => {
    watch("./src/php/**/*", series(phpCopy, browserReload));
    // SCSSはstreamでCSS注入するのでbrowserReload不要
    watch("./src/scss/**/*.scss", compileSass);
    watch("./src/js/**/*.js", series(jsCopy, browserReload));
    watch("./src/img/**/*", series(imageCopy, browserReload));
    watch("./src/copy/**/*", series(copy, browserReload));
};


module.exports = {
    php: phpCopy,
    sass: compileSass,
    js: jsCopy,
    image: imageCopy,
    copy: copy,
    distclean: distClean,
    build: series(distClean, parallel(phpCopy, compileSass, jsCopy, copy, imageCopy)),
    default: series(
        distClean,
        parallel(phpCopy, compileSass, jsCopy, copy, imageCopy),
        series(buildServer, watchFiles)
    ),
};