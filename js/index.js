$(function(){
    //트리거버튼 눌렀을 때
    $('#trigger').click(function(e){
        e.preventDefault();
        $('#main-menu li, #main-menu').toggleClass('active');
        $(this).toggleClass('active');
        
    });
    
    // 네온효과
    $('.ma-cd-wrap').hover(function() {
        $(this).find('h4').addClass('neon-glow');
        }, function() {
            $(this).find('h4').removeClass('neon-glow');
        });

        $('.ma-sub2-cir a, .ma-cd-wrap a').hover(function() {
            $(this).toggleClass('neon-glow');
    });

    //돌아가는버튼
    $('.ma-cd-btn a').hover(function() {
        $(this).toggleClass('fa-spin');
    });

    var $carousel = $('.ma-sub1-carousel');
    var $slides = $('.ma-sub1-cd');
    var slideCount = $slides.length;
    var currentIndex = 1;
    var startX = 0;
    var currentX = 0; // 실시간 움직임 거리
    var isAnimated = false;
    var isMobile = false;

    function initLayout() {
        if ($(window).width() <= 749) {
            if (!isMobile) {
                isMobile = true;
                if ($carousel.find('.clone').length === 0) {
                    $carousel.append($slides.first().clone().addClass('clone'));
                    $carousel.prepend($slides.last().clone().addClass('clone'));
                }
                moveSlide(1, 0);
            }
        } else {
            if (isMobile) {
                isMobile = false;
                $carousel.find('.clone').remove();
                $carousel.css({'transform': 'none', 'transition': 'none'});
                currentIndex = 1;
            }
        }
    }

    function moveSlide(index, speed) {
        isAnimated = true;
        var offset = -index * 100;
        $carousel.css({
            'transition': 'transform ' + speed + 'ms ease-out',
            'transform': 'translateX(' + offset + '%)'
        });

        currentIndex = index;

        setTimeout(function() {
            if (currentIndex <= 0) {
                $carousel.css('transition', 'none');
                currentIndex = slideCount;
                $carousel.css('transform', 'translateX(-' + (currentIndex * 100) + '%)');
            } else if (currentIndex >= slideCount + 1) {
                $carousel.css('transition', 'none');
                currentIndex = 1;
                $carousel.css('transform', 'translateX(-' + (currentIndex * 100) + '%)');
            }
            isAnimated = false;
        }, speed);
    }

    // 터치 시작
    $carousel.on('touchstart', function(e) {
        if (!isMobile || isAnimated) return;
        startX = e.originalEvent.touches[0].pageX;
        $carousel.css('transition', 'none'); // 움직이는 동안은 부드럽게 따라오도록 애니메이션 끔
        if ($.fn.fullpage) $.fn.fullpage.setAllowScrolling(false);
    });

    // [핵심] 터치 이동 - 손가락 따라오기
    $carousel.on('touchmove', function(e) {
        if (!isMobile || isAnimated) return;
        var x = e.originalEvent.touches[0].pageX;
        var walk = x - startX; // 움직인 거리
        
        // 현재 위치(currentIndex * 100%)에서 손가락이 움직인 픽셀만큼 실시간 이동
        // %와 px을 섞어 쓰기 위해 가급적 계산을 유지
        var carouselWidth = $carousel.width();
        var movePercent = (walk / carouselWidth) * 100;
        var totalMove = -(currentIndex * 100) + movePercent;

        $carousel.css('transform', 'translateX(' + totalMove + '%)');
    });

    // 터치 종료
    $carousel.on('touchend', function(e) {
        if (!isMobile || isAnimated) return;
        var endX = e.originalEvent.changedTouches[0].pageX;
        var diff = startX - endX;

        if (Math.abs(diff) > 70) { // 70px 이상 밀었을 때만 페이지 전환
            if (diff > 0) moveSlide(currentIndex + 1, 300);
            else moveSlide(currentIndex - 1, 300);
        } else {
            // 적게 밀었으면 원래 자리로 튕겨 돌아감
            moveSlide(currentIndex, 200);
        }
        if ($.fn.fullpage) $.fn.fullpage.setAllowScrolling(true);
    });

    $(window).on('resize', initLayout);
    initLayout();

    

    

});