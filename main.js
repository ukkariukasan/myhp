// 画面をスクロールした時に実行する
window.addEventListener("scroll", function () {
  const backToTop = document.getElementById("js-back-to-top"); // ボタンを取得
  const profileSection = document.getElementById("PROFILE"); // プロフィールの見出しを取得

  // プロフィール見出しの画面上部からの距離を取得
  const profilePosition =
    profileSection.getBoundingClientRect().top + window.pageYOffset;

  // 現在のスクロール位置が、プロフィール見出しの位置を越えたら
  if (window.pageYOffset > profilePosition) {
    backToTop.classList.add("is-show"); // 表示用のクラスをつける
  } else {
    backToTop.classList.remove("is-show"); // クラスを外す
  }
});
