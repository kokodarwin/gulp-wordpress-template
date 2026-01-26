jQuery(function ($) {


    var topBtn = $(".js-pagetop");
    topBtn.hide();

    // ボタンの表示設定
    $(window).scroll(function () {
        if ($(this).scrollTop() > 80) {
            // 指定px以上のスクロールでボタンを表示
            topBtn.fadeIn();
        } else {
            // 画面が指定pxより上ならボタンを非表示
            topBtn.fadeOut();
        }
    });

    // ボタンをクリックしたらスクロールして上に戻る
    topBtn.click(function () {
        $("body,html").animate({
                scrollTop: 0,
            },
            300,
            "swing"
        );
        return false;
    });


    //ヘッダーがスクロールすると隠れる
    var beforePos = 0;
    var elemTop = 0;

    function ScrollAnime() {
        var scroll = $(window).scrollTop();
        if (scroll == 0) {} else if (elemTop > scroll || 0 > scroll - beforePos) {
            $('header').removeClass('UpMove');
            $('header').addClass('DownMove');
        } else {
            $('header').removeClass('DownMove');
            $('header').addClass('UpMove');
        }
        beforePos = scroll;
    }
    $(window).scroll(function () {
        ScrollAnime();
    });

    // こちらだとトップに戻ったらdownmoveが消える
    // var beforePos = 0;
    // var elemTop = 0;

    // function ScrollAnime() {
    //     var scroll = $(window).scrollTop();
    //     if (scroll == 0) {
    //         $('header').removeClass('DownMove');
    //     } else if (elemTop > scroll || 0 > scroll - beforePos) {
    //         $('header').removeClass('UpMove');
    //         $('header').addClass('DownMove');
    //     } else {
    //         $('header').removeClass('DownMove');
    //         $('header').addClass('UpMove');
    //     }
    //     beforePos = scroll;
    // }
    // $(window).scroll(function() {
    //     ScrollAnime();
    // });


    // スムーススクロール (絶対パスのリンク先が現在のページであった場合でも作動)

    $(document).on("click", 'a[href*="#"]', function () {
        let time = 400;
        let header = $("header").innerHeight();
        let target = $(this.hash);
        if (!target.length) return;
        let targetY = target.offset().top - header;
        $("html,body").animate({
                scrollTop: targetY,
            },
            time,
            "swing"
        );
        return false;
    });


    //youtube
    $(function () {
        if ($(".js-modal-video").length) {
            $(".js-modal-video").modalVideo({
                channel: "youtube",
                youtube: {
                    controls: 1, // コントロール表示（0は非表示）
                },
            });
        }
    });


    //モーダル複数
    $('.js-modalOpen').click(function () {
        var modalId = $(this).attr('data-modal');
        $('.js-modalBlock').hide();
        $('#' + modalId).fadeIn(500);
        $('.js-modal').fadeIn(500);
    });

    $('.js-modalClose').click(function () {
        $('.js-modal, .js-modalBlock').fadeOut(500);
    });

    $('.js-modal').click(function (event) {
        if (!$(event.target).closest('.js-modalBlock').length) {
            $('.js-modal, .js-modalBlock').fadeOut(500);
        }
    });

    $('.js-modalBlock').click(function (event) {
        event.stopPropagation();
    });


    //モーダル1つ
    // $('.js-modalOpen').click(function() {
    //     $('.js-modal').fadeIn(500);
    // });

    // $('.js-modalClose').click(function() {
    //     $('.js-modal').fadeOut(500);
    // });

    // $('.js-modal').click(function(event) {
    //     if (!$(event.target).closest('.js-modalBlock').length) {
    //         $('.js-modal').fadeOut(500);
    //     }
    // });

    // $('.js-modalBlock').click(function(event) {
    //     event.stopPropagation();
    // });

    var swiper = new Swiper(".js-slider", {
        loop: true,
        effect: "fade",
        speed: 2000,
        allowTouchMove: false, // スワイプ無効
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        slidesPerView: 1,
        disableOnInteraction: false,
        loopAdditionalSlides: 1,
        centeredSlides: true,
        // 前後の矢印
        navigation: {
            nextEl: '.js-bannerNext',
            prevEl: '.js-bannerPrev',
        },
        pagination: {
            el: ".p-slider__pagination",
            clickable: true,
        },
    });

});


//gsap
document.addEventListener("DOMContentLoaded", function (event) {
    const loaderLogo = document.querySelector('.js-loader-logo');
    const loader = document.querySelector('.js-loader');
    // オープニングアニメ === === ==
    if (loaderLogo && loader) {
        const opening = gsap.timeline();
        opening.fromTo(
            '.js-loader-logo', {
                clipPath: "inset(0% 100% 0% 0%)",
            }, {
                clipPath: "inset(0% 0% 0% 0%)",
                autoAlpha: 1,
                ease: Power2.easeOut,
                delay: 0.1,
                duration: 1.2,
            }
        );
        opening.fromTo(
            '.js-loader', {
                clipPath: "inset(0% 0% 0% 0%)",
            }, {
                clipPath: "inset(0% 0% 0% 100%)",
                delay: 0.15,
                duration: 1.2,
                ease: Power2.easeOut,
            }
        )
        opening.to(
            '.js-loader', {
                display: "none",
            },
        )
        window.addEventListener("load", function () {
            opening.play();
        });
    }


    //フェードイン
    const customPosition = $(window).width() < 768 ? 150 : 300;
    const startPosition = "top+=" + customPosition + " bottom";
    const fadeIns = gsap.utils.toArray('.js-fadeIn');
    fadeIns.forEach((fadeIn) => {
        gsap.fromTo(
            fadeIn, {
                y: 30,
                autoAlpha: 0,
            }, {
                y: 0,
                autoAlpha: 1,
                duration: 2,
                ease: Power2.easeOut,
                scrollTrigger: {
                    trigger: fadeIn,
                    start: startPosition,
                },
            }
        )
    });

    //スマホではスクロールして表示、PCではstaggerを使う
    const fadeIns2 = document.querySelectorAll('.js-fadeIn2');
    const fadeIn2Children = document.querySelectorAll('.js-fadeIn2-child');
    // ウィンドウの幅が767px以下かどうかをチェック
    let isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) {
        // Mobile (width <= 767px)
        fadeIn2Children.forEach((child) => {
            gsap.fromTo(
                child, {
                    autoAlpha: 0,
                    yPercent: 12,
                }, {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 1.6,
                    ease: Power2.easeOut,
                    scrollTrigger: {
                        trigger: child,
                        start: startPosition,
                    }
                }
            );
        });
    } else {
        // Desktop (width > 767px)
        fadeIns2.forEach((fadeIn2) => {
            gsap.fromTo(
                fadeIn2.querySelectorAll('.js-fadeIn2-child'), {
                    autoAlpha: 0,
                    yPercent: 12,
                }, {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 1.6,
                    ease: Power2.easeOut,
                    scrollTrigger: {
                        trigger: fadeIn2,
                        start: startPosition,
                    },
                    stagger: {
                        each: 0.4,
                    }
                }
            );
        });
    }
});

//iPhoneハック
if (navigator.userAgent.indexOf('iPhone') > 0) {
    let body = document.getElementsByTagName('body')[0];
    body.classList.add('iPhone');
}

if (navigator.userAgent.indexOf('Android') > 0) {
    let body = document.getElementsByTagName('html')[0];
    body.classList.add('Android');
}