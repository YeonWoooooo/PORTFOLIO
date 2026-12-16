$(function(){
    var winWidth=$(window).width();


/* PORTFOLIO NAVIGATION */
/* PORTFOLIO NAVIGATION */
$(document).ready(function() {

    const $menuLinks = $('header .menu a');
    const $sections = $('section[id]');

    // 스크롤 위치에 따라 현재 메뉴 변경
    $(window).on('scroll', function() {

        let currentSection = '';
        const scrollPosition = $(window).scrollTop();

        $sections.each(function() {
            const sectionTop = $(this).offset().top;

            if (scrollPosition >= sectionTop - 200) {
                currentSection = $(this).attr('id');
            }
        });

        $menuLinks.removeClass('active');

        $menuLinks.filter('[href="#' + currentSection + '"]')
                .addClass('active');
    });

    // 메뉴 클릭 시 부드럽게 이동
    $menuLinks.on('click', function(e) {
        e.preventDefault();

        const target = $(this).attr('href');
        const $target = $(target);

        if (!$target.length) return;

        // 기존 이동 애니메이션 중단 후 새 위치로 이동
        $('html, body').stop(true).animate({
            scrollTop: $target.offset().top
        }, 1000, 'swing');

        // 클릭한 메뉴 활성화
        $menuLinks.removeClass('active');
        $(this).addClass('active');
    });

});


    var btn = $('#button');
    $(window).scroll(function() {
        if ($(window).scrollTop() > 300) {
            btn.addClass('show');
        } else {
            btn.removeClass('show');
        }
        });

        btn.on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({scrollTop:0}, '300');
        });

    //nav
    const links = document.querySelectorAll('.nav__link');
    const light = document.querySelector('.nav__light');

    function moveLight({ offsetLeft, offsetWidth }) {
    light.style.left = `${offsetLeft - offsetWidth/4}px`;
    }

    function activeLink(linkActive) {
    links.forEach(link => {
        link.classList.remove('active');
        linkActive.classList.add('active');
    })
    }


    links.forEach((link) => {
    link.addEventListener('click', (event) => {
        moveLight(event.target);
        activeLink(link);
    })
    })

    
// 첫 번째 경력사항 초기 열림
const $careerItems = $('.section02 .info_edu:not(.edu) .edu_text');

// 기존 상태 초기화
$careerItems.removeClass('active');
$careerItems.children('.edu_p').hide();

// 첫 번째 경력사항 열기
const $firstCareer = $careerItems.first();
$firstCareer.addClass('active');
$firstCareer.children('.edu_p').show();

// 경력사항 클릭 이벤트
$careerItems.off('click.careerAccordion').on('click.careerAccordion', function() {
    const $this = $(this);
    const $target = $this.children('.edu_p');
    const isOpening = !$this.hasClass('active');

    // 다른 경력사항 닫기
    $careerItems.not($this)
        .removeClass('active')
        .children('.edu_p')
        .stop(true, true)
        .slideUp(200);

    // 선택한 경력사항 열기 또는 닫기
    if (isOpening) {
        $this.addClass('active');
        $target.stop(true, true).slideDown(200);
    } else {
        $this.removeClass('active');
        $target.stop(true, true).slideUp(200);
    }
});


    //skill bar
    function barAnimation(){
        $(".bar").each(function(){
            $(this).find(".bar-inner").animate({
            width: $(this).attr("data-width")
            },2000)
        });
    }
    function barStop(){
        $(".bar").each(function(){
            $(this).find(".bar-inner").animate({
            width: 0
            },2000)
        });
    }


    var swiper = new Swiper(".mySwiper", {
        loop: true,
        slidesPerView: "auto",
        spaceBetween: 30,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        pagination: {
        el: ".swiper-pagination",
        clickable: true,
        mousewheel: true,
        keyboard: true,
        },
    });

    //gall

    var gall=$('.line_gallery');
    var gallBox=$('.line_gallery .line_gallery_box');
    var gallHeight=gallBox.find('.item').height();
    var item=gallBox.find('.item');
    var gallNum=0;
    var gallTotal=item.length;
    var timer=null;
    //console.log(gallTotal);
    //gallBox.css('top',-gallHeight);
    gallBox.find('.line:nth-child(2) .item').css('opacity',1);

    setTimeout(timerfn,5000);
    function timerfn(){
        gallMove();
        timer=setTimeout(timerfn,5000);
    }
    function gallMove(){       
        gallBox.animate({'top':'-='+gallHeight}, 700, function(){
            gallBox.find('.line').first().appendTo(gallBox);
            gallBox.css('top',0);
            gallBox.find('.line .item').css('opacity',0.3);
            gallBox.find('.line:nth-child(2) .item').css('opacity',1);
        });        
    }
    gall.mouseover(function(){
        clearTimeout(timer);
    });
    gall.mouseout(function(){
        timer=setTimeout(timerfn,1000);
    });
    
    item.click(function(){
        var itemData=$(this).attr('data');
        gallNum=itemData;
        console.log(itemData);
        $('.popup-1 .container-1').append('<img src="img/gallery'+itemData+'.png">');
        $('.popup-1').show();
        $('.popup-1').css('position', 'fixed');
        $('.popup-1 .container-1').fadeIn();
    });



    // gall_popup
    $('.popup_prev').click(function(e){
        e.preventDefault();
        $('.popup-1 .container-1').empty();
        gallNum--;
        if(gallNum<1){
            gallNum=gallTotal;
        }
        $('.popup-1 .container-1').append('<img src="img/gallery'+gallNum+'.png">');
        $('.popup-1').show();
        $('.popup-1 .container-1').fadeIn();
    });


    $('.popup_next').click(function(e){
        e.preventDefault();
        $('.popup-1 .container-1').empty();
        gallNum++;
        if(gallNum>gallTotal){
            gallNum=1;
        }
        $('.popup-1 .container-1').append('<img src="img/gallery'+gallNum+'.png">');
        $('.popup-1').show();
    });


    $('.popup_close').click(function(e){
        e.preventDefault();
        $('.popup-1 .container-1').empty();
        $('.popup-1').hide();
    });

    // Section07
    
/* SECTION07 CATEGORY FILTER */

$('.section07 .filter-btn').on('click', function() {

    const filter = $(this).data('filter');

    $('.section07 .filter-btn').removeClass('active');
    $(this).addClass('active');

    $('.section07 .grid .item').each(function() {

        const isMatch = filter === 'all' || $(this).hasClass(filter);

        $(this).toggle(isMatch);

    });

});


/* PROJECT POPUP */

$('.section07 .project-card').on('click', function() {

    const $project = $(this).closest('.item');
    const $images = $project.find('.project-images img');
    const $modalContent = $('.project-modal .modal-content');

    $modalContent.empty().removeClass('single-image');

    $images.each(function() {

    const src = $(this).attr('src');

    if (src) {
        $('<img>', {
            src: src,
            alt: $(this).attr('alt') || ''
        }).appendTo($modalContent);
    }

});

// 이미지가 1개라면 가운데 정렬 클래스 추가
if ($modalContent.find('img').length === 1) {
    $modalContent.addClass('single-image');
}

$('.project-modal').addClass('show');
$('body').css('overflow', 'hidden');

});


/* CLOSE POPUP */

function closeProjectModal() {
    $('.project-modal').removeClass('show');
    $('.project-modal .modal-content').empty();
    $('body').css('overflow', '');
}

$('.project-modal .modal-close').on('click', closeProjectModal);

$('.project-modal').on('click', function(e) {

    if ($(e.target).is('.project-modal')) {
        closeProjectModal();
    }

});

$(document).on('keydown', function(e) {

    if (e.key === 'Escape') {
        closeProjectModal();
    }

});

});