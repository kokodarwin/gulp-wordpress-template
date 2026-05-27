<?php


function my_setup()
{
	add_theme_support('post-thumbnails'); /* アイキャッチ */
	add_theme_support('automatic-feed-links'); /* RSSフィード */
	add_theme_support('title-tag'); /* タイトルタグ自動生成 */
	add_theme_support(
		'html5',
		array( /* HTML5のタグで出力 */
			'search-form',
			'comment-form',
			'comment-list',
			'gallery',
			'caption',
		)
	);
}
add_action('after_setup_theme', 'my_setup');

function my_script_init()
{

	wp_deregister_script('jquery');
	wp_enqueue_script('jquery', '//cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js', "", "1.0.1");
	wp_enqueue_style('swiper', get_template_directory_uri() . '/css/swiper-bundle.min.css', array(), '1.0.1', 'all');
	wp_enqueue_style('my', get_template_directory_uri() . '/css/style.css', array(), date("ymdHis", filemtime(get_stylesheet_directory() . '/css/style.css')), 'all');
	wp_enqueue_script('swiper', get_template_directory_uri() . '/js/swiper-bundle.min.js', array('jquery'), '1.0.1', true);
	wp_enqueue_script('gsap', '//cdnjs.cloudflare.com/ajax/libs/gsap/3.11.5/gsap.min.js', "", "1.0.1");
	wp_enqueue_script('scrollTrigger', '//cdnjs.cloudflare.com/ajax/libs/gsap/3.11.5/ScrollTrigger.min.js', "", "1.0.1");
	wp_enqueue_script('my', get_template_directory_uri() . '/js/script.js', array('jquery'), '1.0.1', true);
}
add_action('wp_enqueue_scripts', 'my_script_init');


// Contact Form 7の自動pタグ無効
add_filter('wpcf7_autop_or_not', 'wpcf7_autop_return_false');
function wpcf7_autop_return_false()
{
	return false;
}

//トップページへのリダイレクト
function redirect_404_to_homepage()
{
	if (is_404()) {
		wp_redirect(home_url(), 301);
		exit;
	}
}
add_action('template_redirect', 'redirect_404_to_homepage');


//ブラウザ固有のclassを付与する
function browser_body_class($classes)
{
	global $is_safari, $is_gecko;

	if ($is_safari) {
		$classes[] = 'safari';
	} elseif ($is_gecko) {
		$classes[] = 'firefox';
	}

	return $classes;
}
add_filter('body_class', 'browser_body_class');
