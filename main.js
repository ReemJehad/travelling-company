document.querySelector('.download-btn').addEventListener('click', function() {
    window.location.href = 'https://play.google.com/store/apps/details?id=com.example.app';
});
window.addEventListener("DOMContentLoaded", function () {
 

    const currentURL = window.location.href;
  const navLinks = document.querySelectorAll("nav ul li a");

  navLinks.forEach(link => {
    if (link.href === currentURL) {
      link.classList.add("active");
    }
  });

})
const imageSlider = [...document.querySelectorAll(".image-slider")]
  const nextBtn = document.querySelector('.post-btn');
  const prevBtn = document.querySelector('.pre-btn');
imageSlider.forEach((item,i)=>{
  let containerDimention=item.getBoundingClientRect();
  let containerWidth=containerDimention.width;
  nextBtn.addEventListener('click', () => {
  item.scrollLeft+=containerWidth;
  });
 prevBtn.addEventListener('click', () => {
   item.scrollLeft-=containerWidth;
  });
})
