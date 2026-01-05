var header = document.querySelector('.header')
var slider = document.querySelector('.content .slider')
var btnNext = document.querySelector('#btn-next')
var btnPrev = document.querySelector('#btn-prev')
var content = document.querySelector('.content')

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scroll-header')
  } else {
    header.classList.remove('scroll-header')
  }
})

var index = 0
var total = document.querySelectorAll('.slide').length

function showSlides(i) {
  let slideWidth = content.offsetWidth

  if (i >= total) {
    index = 0
  } else if (i < 0) {
    index = total - 1
  } else {
    index = i
  }

  slider.style.transform = `translateX(-${index * slideWidth}px)`
}

btnNext.addEventListener('click', () => {
  showSlides(index + 1)
})

btnPrev.addEventListener('click', () => {
  showSlides(index - 1)
})
