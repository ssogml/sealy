// gnb
$(".gnb > li").mouseenter(function () {
  $(this).find(".depth2").stop().fadeIn();
});
$(".gnb > li").mouseleave(function () {
  $(this).find(".depth2").stop().fadeOut();
});

//btn_ham
$(".btn_ham").click(function () {
  $(".dim").fadeIn();
  $(".mgnb_wrap").animate({
    "right": "0"
  });
});

$(".mgnb_close").click(function () {
  $(".dim").fadeOut();
  $(".mgnb_wrap").animate({
    "right": "-100%"
  });
});


// 검색영역
$(".btn_search").click(function () {
  $(".search").fadeIn();
});

$(".search_close").click(function () {
  $(".search").fadeOut();
});

// visual 슬라이드
const visual_list = new Swiper(".visual_list", {
  loop: true,
  effect: "fade",
  pagination: {
    el: ".swiper-pagination",
    type: "fraction", // 버튼 종류 설정 'bullets' | 'fraction' | 'progressbar'
  },
  navigation: {
    nextEl: '.swiper-button-next', // 다음 버튼
    prevEl: '.swiper-button-prev', // 이전 버튼
  },
});

// about 슬라이드
const about_txt_list = new Swiper(".about_txt_list", {
  effect: "fade", // fade 효과 슬라이드
  fadeEffect: { // fade 효과에서 겹치지 않게 
    crossFade: true
  },
  autoplay: {
    delay: 3000, // 슬라이드가 머무르는 시간, 5000=5초
    disableOnInteraction: false, // 스와이프 후 자동 재생이 비활성화 되지 않음
  },
});
const about_img_list = new Swiper(".about_img_list", {
  pagination: {
    el: ".swiper-pagination",
    type: "bullets", // 버튼 종류 설정 'bullets' | 'fraction' | 'progressbar'
  },
});

// about 관련 슬라이드 2개 연결
about_txt_list.controller.control = about_img_list;
about_img_list.controller.control = about_txt_list;

// prd 슬라이드
const prd_list = new Swiper(".prd_list", {
  slidesPerView: 1, //모바일
  breakpoints: {
    1200: { slidesPerView: 3, },
    650: { slidesPerView: 2, },
  },
  centeredSlides: true, // 활성화된 슬라이드가 가운데
  loop: true, // 보이는 갯수 * 2 만큼의 슬라이드가 처리
  navigation: {
    nextEl: '.prd-next', // 다음 버튼
    prevEl: '.prd-prev', // 이전 버튼
  },
});


$(".collect ul li").click(function () { // li에 클릭했을 때
  // li 중 클릭한 요소에 active 클래스 추가, 나머지는 active 클래스 제거
  $(this).addClass("active").siblings().removeClass("active");

  // $(this).siblings().removeClass("active");
  // li 중 클릭한 요소의 형제요소에 active 클래스 제거
});

