<?php
/*
Template Name: サンクスページ
*/
?>
<?php get_header(); ?>
<main>
    <section class="p-thanks">
        <div class="p-thanks__inner">
            <div class="p-thanks__icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none">
                    <circle cx="40" cy="40" r="38" stroke="#032D69" stroke-width="4" />
                    <path d="M22 40L34 52L58 28" stroke="#032D69" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </div>
            <h1 class="p-thanks__title">お問い合わせ<br class="u-sp">ありがとうございます。</h1>
            <p class="p-thanks__text">お問い合わせいただきありがとうございます。<br>2〜3営業日以内に、担当よりメールにて返信させていただきます。</p>
            <div class="p-thanks__btn">
                <a href="<?php echo esc_url(home_url('/')); ?>" class="p-thanks__link">トップページに戻る</a>
            </div>
        </div>
    </section>
</main>
<?php get_footer(); ?>