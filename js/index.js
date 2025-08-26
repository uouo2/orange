AOS.init({
    once: 'true',
    duration: 2000,
});

// 최하단 진행이벤트 슬라이드
var eventSwiper = new Swiper(".eventSwiper", {
    pagination: {
        el: ".eventBar",
        type: "progressbar",
    },
    navigation: {
        nextEl: ".eventNext",
        prevEl: ".eventPrev",
    },
    loop: true,
    speed: 1800,
    autoplay: {
        delay: 2000,
    },
    spaceBetween: 10,
});

eventSwiper.on('slideChange', function () {
    let currentNum = eventSwiper.realIndex + 1
    let num = document.querySelector('.sec5 span.current')
    num.innerText = currentNum
});

// 스크롤
let scrollInterval;

$(function () {
    // 헤더
    $('.menu-wrap>ul').mouseenter(function () {
        $('header').addClass('on')
    })
    $('header').mouseleave(function () {
        $('header').removeClass('on')
    })
    $(window).scroll('scroll', function () {
        if ($(window).scrollTop() > 0) {
            $('header').addClass('scrolled');
        } else {
            $('header').removeClass('scrolled');
        }
    });

    //진행 이벤트 슬라이드 재생 버튼
    $('.sec5 .stop').click(function () {
        $('.stop').toggleClass('start')
        if ($(this).hasClass('start') == true) {
            eventSwiper.autoplay.stop()
        } else {
            eventSwiper.autoplay.start()
        }
    })

    // 푸터 스크롤팝업
    $(".footer-button").on("click", function (e) {
        e.stopPropagation();
        $(".scroll-wrap").toggle();
    });

    // 팝업 스크롤
    $('footer .upbtn').mouseenter(function () {
        clearInterval(scrollInterval);
        scrollInterval = setInterval(function () {
            var $scrollEl = $('.scroll-wrap ul');
            var currentScroll = $scrollEl.scrollTop();
            var scrollMax = $scrollEl[0].scrollHeight - $scrollEl.outerHeight();
            if (currentScroll > 0) {
                $('.scroll-wrap ul').scrollTop(currentScroll - 5);
            } else {
                clearInterval(scrollInterval);
            }

            if (currentScroll > 0) {
                $('.upbtn').removeClass('none');
            } else {
                $('.upbtn').addClass('none');
            }

            if (currentScroll < scrollMax) {
                $('.downbtn').removeClass('none');
            } else {
                $('.downbtn').addClass('none');
            }
        }, 10);
    })
    $('footer .upbtn').mouseleave(function () {
        clearInterval(scrollInterval);
        scrollInterval = null;
    })


    $('footer .downbtn').mouseenter(function () {
        clearInterval(scrollInterval);
        scrollInterval = setInterval(function () {
            var $scrollEl = $('.scroll-wrap ul');
            var currentScroll = $scrollEl.scrollTop();
            var scrollMax = $scrollEl[0].scrollHeight - $scrollEl.outerHeight();

            if (currentScroll < scrollMax) {
                $scrollEl.scrollTop(currentScroll + 5);
            } else {
                clearInterval(scrollInterval);
            }

            // 버튼 상태 업데이트
            if (currentScroll > 0) {
                $('.upbtn').removeClass('none');
            } else {
                $('.upbtn').addClass('none');
            }

            if (currentScroll >= scrollMax) {
                $('.downbtn').addClass('none');
            } else {
                $('.downbtn').removeClass('none');
            }
        }, 10);
    });
    $('footer .downbtn').mouseleave(function () {
        clearInterval(scrollInterval);
        scrollInterval = null;
    })
});