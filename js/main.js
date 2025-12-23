const plusImage = document.getElementsByClassName(
  "content__article-header-image"
);
const faqsExplain = document.getElementsByClassName("content__article-title");
console.log(plusImage);
for (let i = 0; i < plusImage.length; i++) {
  //   plusImage[i].addEventListener("click", () => {
  //     if (faqsExplain[i].style.display === "block") {
  //       faqsExplain[i].style.display = "none";
  //       plusImage[i].src = "faq-accordion-main/assets/images/icon-plus.svg";
  //     } else {
  //       faqsExplain[i].style.display = "block";
  //       plusImage[i].src = "faq-accordion-main/assets/images/icon-minus.svg";
  //     }
  //   });
  plusImage[i].addEventListener("click", () => {
    faqsExplain[i].classList.toggle("content__article-title-show");
    plusImage[i].src = faqsExplain[i].classList.contains(
      "content__article-title-show"
    )
      ? "faq-accordion-main/assets/images/icon-minus.svg"
      : "faq-accordion-main/assets/images/icon-plus.svg";
  });
}
