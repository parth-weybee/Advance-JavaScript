"use strict";

///////////////////////////////////////
// Modal window

const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnCloseModal = document.querySelector(".btn--close-modal");
const btnsOpenModal = document.querySelectorAll(".btn--show-modal");
const btnScrollTo = document.querySelector(".btn--scroll-to");
const sectionScrollTo = document.querySelector("#section--1");
const tab_container = document.querySelector('.operations__tab-container');
const tab = document.querySelectorAll('.operations__tab');
const container = document.querySelectorAll('.operations__content');
const nav = document.querySelector('.nav');


const openModal = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
};

btnsOpenModal.forEach((btn) => {
  btn.addEventListener("click", openModal);
});
btnCloseModal.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

btnScrollTo.addEventListener("click", function (e) {
  const sectionRect = sectionScrollTo.getBoundingClientRect();
//   window.scrollTo({
//     left: sectionRect.left + window.pageXOffset,
//     top: sectionRect.top + window.pageYOffset,
//     behavior: "smooth",
//   });
  sectionScrollTo.scrollIntoView({behavior:'smooth'});
});

document.querySelector('.nav__links').addEventListener('click',function(e)
{
    e.preventDefault();
    if(e.target.classList.contains('nav__link'))
    {
        const id = e.target.getAttribute('href');
        document.querySelector(id).scrollIntoView({behavior:'smooth'});
    }
})


tab_container.addEventListener('click',(e)=>
{
    const clicked = e.target.closest('button');
    if(!clicked) return;
    tab.forEach((t)=>t.classList.remove('operations__tab--active'));
    clicked.classList.add('operations__tab--active');
    container.forEach((c)=>c.classList.remove('operations__content--active'));
    document.querySelector(`.operations__content--${clicked.dataset.tab}`).classList.add('operations__content--active');
});

const navHover = function(e)
{
    const link = e.target.closest('.nav__item');
    if(link)
    {
        const siblings = [...link.closest('.nav__links').children];
        const logo = link.closest('.nav').querySelector('img');
        siblings.forEach((s)=>{
            if(s!=link) s.style.opacity = this;
        })
        logo.style.opacity = this;
    }
}
nav.addEventListener('mouseover',navHover.bind(0.5));
nav.addEventListener('mouseout',navHover.bind(1));

//Sticky Navbar simple
// const sectionInitialCor = sectionScrollTo.getBoundingClientRect();
// window.addEventListener('scroll',()=>
// {
//     const yScroll = window.pageYOffset;
//     if(yScroll>sectionInitialCor.top)
//     {
//         nav.classList.add('sticky');
//     }
//     else
//     {
//         nav.classList.remove('sticky');
//     }
// })

//Sticky Navbar with Intersection Observer
const header = document.querySelector('.header');
const stickyNav = (entries)=>
{   
    const [entry] =entries;
    if(!entry.isIntersecting)
    {
        nav.classList.add('sticky');
    }
    else
    {
        nav.classList.remove('sticky');
    }
}
const headerObserver = new IntersectionObserver(stickyNav,{
    root: null,
    threshold: 0,
    rootMargin: '-90px'
});
headerObserver.observe(header);

//Animation
const allSection = document.querySelectorAll('.section');
const revealSection = function(entries,observer){
    const [entry] = entries;
    if(!entry.isIntersecting) return
    entry.target.classList.remove('section--hidden');
    observer.unobserve(entry.target);  
}
const sectionObserver = new IntersectionObserver(revealSection,{
    root: null,
    threshold: 0.15
});

allSection.forEach((section)=>
{
    sectionObserver.observe(section);
    // section.classList.add('section--hidden')
})

//Lazy Load Images

const imgTarget = document.querySelectorAll('img[data-src]');

const lazyLoad = function(entries,observer)
{
    const [entry]= entries;
    if(!entry.isIntersecting) return;
    entry.target.src = entry.target.dataset.src;
    entry.target.classList.remove('lazy-img');
    observer.unobserve(entry.target)
}
const imageObserver = new IntersectionObserver(lazyLoad,{
    root: null,
    threshold: 0.6,
    rootMargin: '200px'
});
imgTarget.forEach((image)=>
{
    imageObserver.observe(image);
})

// Slider Code

const slides = document.querySelectorAll('.slide');
const sliderPrevBtn = document.querySelector('.slider__btn--left');
const sliderNextBtn = document.querySelector('.slider__btn--right');
const dotsContainer = document.querySelector('.dots');

let currentSlide = 0;
const maxSlide = slides.length;

const createDots = function()
{
    slides.forEach((_,i)=>
    {
        dotsContainer.insertAdjacentHTML('beforeend',
            `<button class='dots__dot' data-slide='${i}'></button>`)
    })
}
createDots();

const activeDot = function(currentSlide)
{
    const btns = document.querySelectorAll('.dots__dot');
    btns.forEach((btn)=>btn.classList.remove('dots__dot--active'));
    // console.log(document.querySelector('.'))
    document.querySelector(`.dots__dot[data-slide='${currentSlide}']`).classList.add('dots__dot--active');
}
activeDot(0);
const sliderSlide = (curSlide)=>
{
    slides.forEach((slide,i)=>{
        slide.style.transform = `translateX(${100*(i-curSlide)}%)`;
    })
}
sliderSlide(0);
const sliderNext = ()=>
{
    if(currentSlide == maxSlide-1)
    {
        currentSlide=0;
    }
    else
    {
        currentSlide++;
    }
    sliderSlide(currentSlide);
    activeDot(currentSlide);
}
const sliderPrev = ()=>
{
    if(currentSlide == 0)
    {
        currentSlide=maxSlide-1;
    }
    else
    {
        currentSlide--;
    }
    sliderSlide(currentSlide);
    activeDot(currentSlide);
}

sliderPrevBtn.addEventListener('click',sliderPrev);
sliderNextBtn.addEventListener('click',sliderNext);

document.addEventListener('keydown',(e)=>
{
    e.key==='ArrowLeft' && sliderPrev();
    e.key==='ArrowRight' && sliderNext();
})

//dots

dotsContainer.addEventListener('click',function(e)
{
    const btn = e.target.closest('button');
    if(!btn) return;
    const {slide} = e.target.dataset;
    sliderSlide(slide);
    activeDot(slide);
})