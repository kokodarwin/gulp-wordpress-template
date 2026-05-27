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

const imagemin = require("gulp-imagemin");
const imageminPngquant = require("imagemin-pngquant");
const imageminMozjpeg = require("imagemin-mozjpeg");
const imageminSvgo = require("imagemin-svgo");

const browserSync = require("browser-sync");
const webp = require("gulp-webp");

const mode = require("gulp-mode")({
    modes: ["production", "development"],
    default: "development",
    verbose: false
});
const isDevelopment = mode.development();

// テーマ名を変数として定義
const themeName = "WordPress-Template";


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
const imageminOption = [
    imageminPngquant({
        quality: [0.65, 0.8]
    }),
    imageminMozjpeg({
        quality: 80
    }),
    imageminSvgo({
        plugins: [
        {
            name: 'preset-default',
            params: {
                overrides: {
                    removeViewBox: false,
                    removeMetadata: false
                }
            }
        },
        {
            name: 'removeAttrs',
            params: {
                attrs: '(color)'
            }
        }]
    }),
    imagemin.gifsicle({
        interlaced: false,
        optimizationLevel: 1,
        colors: 256
    }),
];
const videoExts = '*.{mp4,webm,mov,avi,ogv}';

const imageminFunc = () => {
    return src(['./src/img/**/*.{png,jpg,jpeg,svg}', `!./src/img/**/${videoExts}`])
        .pipe(plumber({
            errorHandler: notify.onError("Error: <%= error.message %>")
        }))
        .pipe(changed(`../${themeName}/img`))
        .pipe(imagemin(imageminOption))
        .pipe(dest(`../${themeName}/img`));
}

// 画像圧縮を無効化し、単純なコピーのみ行う（開発速度優先）
const imageCopy = () => {
    return src(['./src/img/**/*', `!./src/img/**/${videoExts}`])
        .pipe(changed(`../${themeName}/img`))
        .pipe(dest(`../${themeName}/img`));
}

const videoCopy = () => {
    return src(`./src/img/**/${videoExts}`)
        .pipe(changed(`../${themeName}/img`))
        .pipe(dest(`../${themeName}/img`));
}

// webp===========================================
const generateWebp = (done) => {
    src("./src/img/**/*.{png,jpg,jpeg}")
        .pipe(changed(`../${themeName}/img`))
        .pipe(webp())
        .pipe(dest(`../${themeName}/img`));
    done();
};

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
    watch(["./src/img/**/*", `!./src/img/**/${videoExts}`], series(imageCopy, browserReload));
    watch(`./src/img/**/${videoExts}`, series(videoCopy, browserReload));
    watch("./src/copy/**/*", series(copy, browserReload));
};


module.exports = {
    php: phpCopy,
    sass: compileSass,
    js: jsCopy,
    copy: copy,
    imagemin: imageminFunc,
    webp: generateWebp,
    video: videoCopy,
    image: parallel(imageminFunc, generateWebp, videoCopy),
    distclean: distClean,
    // 本番ビルド: 画像圧縮・webp変換あり
    build: series(distClean, parallel(phpCopy, compileSass, jsCopy, copy, imageminFunc, generateWebp, videoCopy)),
    // 開発: 画像圧縮なし・軽量PostCSS
    default: series(
        distClean,
        parallel(phpCopy, compileSass, jsCopy, copy, imageCopy, videoCopy),
        series(buildServer, watchFiles)
    ),
};