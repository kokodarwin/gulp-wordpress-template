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
    return src('./src/php/**/*.{php,png,css}')
        .pipe(dest(`../${themeName}`));
}


// SCSS===========================================
const compileSass = (done) => {
    const postcssPlugins = [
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
    return src("./src/scss/**/*.scss", {
            sourcemaps: (isDevelopment ? true : false)
        })
        .pipe(plumber({
            errorHandler: notify.onError("Error: <%= error.message %>")
        }))
        .pipe(sassGlob())
        .pipe(sass.sync({
            outputStyle: "expanded",
            includePaths: ['src/scss'],

        }))
        .pipe(postcss(postcssPlugins))
        .pipe(dest(`../${themeName}/css`, {
            sourcemaps: (isDevelopment ? "./sourcemaps" : false)
        }))
        .pipe(notify({
            message: 'Sassがコンパイルされました！',
            onLast: true
        }));
};

// JavaScript===========================================
const jsCopy = (done) => {
    return src('./src/js/**/*.js')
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
        // port: 8080,
        // files: ["**/*"],
        proxy: "http://localhost:10044/", //ローカルのsite hostを入れる
        // open: true,
        // watchOptions: {
        //   debounceDelay: 1000,
        // },
    });
    done();
};

const browserReload = (done) => {
    browserSync.reload();
    done();
};


const watchFiles = () => {
    watch("./src/php/**/*", series(phpCopy, browserReload))
    watch("./src/scss/**/*.scss", series(compileSass, browserReload));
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