<!DOCTYPE html>
<html <?php language_attributes(); ?>>

<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="format-detection" content="telephone=no">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <!-- google font -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600&family=Zen+Kaku+Gothic+New:wght@500;700&display=swap" rel="stylesheet">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
    <?php wp_body_open(); ?>
    <header class="p-header">
        <div class="p-header__inner l-inner">
            <div class="p-header__logo">
                <a href="<?php echo esc_url(home_url('/')); ?>">
                    <img src="<?php echo get_template_directory_uri(); ?>/img/common/logo.svg" alt="ジアス">
                </a>
            </div>
            <nav class="p-pcNav">
                <ul class="p-pcNav__items">
                    <li class="p-pcNav__item">
                        <a href="#service" class="p-pcNav__link"><span>サービス内容</span></a>
                    </li>
                    <li class="p-pcNav__item">
                        <a href="#reason" class="p-pcNav__link"><span>選ばれる理由</span></a>
                    </li>
                    <li class="p-pcNav__item">
                        <a href="#industries" class="p-pcNav__link"><span>対応分野</span></a>
                    </li>
                    <li class="p-pcNav__item">
                        <a href="#voice" class="p-pcNav__link"><span>お客様の声</span></a>
                    </li>
                    <li class="p-pcNav__item">
                        <a href="#about" class="p-pcNav__link"><span>特定技能とは</span></a>
                    </li>
                    <li class="p-pcNav__item">
                        <a href="#flow" class="p-pcNav__link"><span>採用の流れ</span></a>
                    </li>
                </ul>
            </nav>
            <div class="p-header__cta">
                <a href="#" class="p-header__ctaBtn p-header__ctaBtn--document">
                    <span class="p-header__ctaIcon p-header__ctaIcon--document"></span>
                    <span class="p-header__ctaTxt">資料請求</span>
                </a>
                <a href="#contact" class="p-header__ctaBtn p-header__ctaBtn--contact">
                    <span class="p-header__ctaIcon p-header__ctaIcon--mail"></span>
                    <span class="p-header__ctaTxt">お問い合わせ</span>
                </a>
            </div>
            <div class="c-hamburger-outer">
                <div class="c-hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    </header>
    <!-- SP Navigation -->
    <nav class="c-spNav">
        <div class="c-spNav__inner">
            <ul class="c-spNav__items">
                <li class="c-spNav__item">
                    <a href="#service" class="c-spNav__link">サービス内容</a>
                </li>
                <li class="c-spNav__item">
                    <a href="#reason" class="c-spNav__link">選ばれる理由</a>
                </li>
                <li class="c-spNav__item">
                    <a href="#industries" class="c-spNav__link">対応分野</a>
                </li>
                <li class="c-spNav__item">
                    <a href="#voice" class="c-spNav__link">お客様の声</a>
                </li>
                <li class="c-spNav__item">
                    <a href="#about" class="c-spNav__link">特定技能とは</a>
                </li>
                <li class="c-spNav__item">
                    <a href="#flow" class="c-spNav__link">採用の流れ</a>
                </li>
            </ul>
            <div class="c-spNav__cta">
                <a href="#" class="c-spNav__ctaBtn c-spNav__ctaBtn--document">
                    <span class="c-spNav__ctaIcon c-spNav__ctaIcon--document"></span>
                    <span>資料請求</span>
                </a>
                <a href="#contact" class="c-spNav__ctaBtn c-spNav__ctaBtn--contact">
                    <span class="c-spNav__ctaIcon c-spNav__ctaIcon--mail"></span>
                    <span>お問い合わせ</span>
                </a>
            </div>
        </div>
    </nav>