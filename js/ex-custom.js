$(function(){
    $(window).on('scroll', function() {
        var wch = $(window).scrollTop();
        
        var subtitle1 = $('.sub-title').eq(0);
        if (wch > subtitle1.offset().top - 250) {
            $('.ex-la-cd').addClass('ani-show');
        }
        

        var target2 = $('.sub-title').eq(1);
        if (windowTop > target2.offset().top -350) {
            $('.ob-ov-wrap, .ob-ov-cts').addClass('active');
        }
        

        var target3 = $('.sub-title').eq(2);
        if (windowTop > target3.offset().top -350) {
            $('.ob-pr-cts, .ob-pr-cts li').addClass('active');
        }
    });
});