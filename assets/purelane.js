/**
 * Purelane Shopify Section Behaviors & Theme Editor Lifecycle
 */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Scroll Reveal Observer Initialization
   */
  function initScrollReveals(container) {
    var scope = container || document;
    var revs = scope.querySelectorAll('.rv');

    if (!revs.length) return;

    if ('IntersectionObserver' in window && !reduceMotion) {
      var ro = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            ro.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

      revs.forEach(function (el) { ro.observe(el); });
    } else {
      revs.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /**
   * Hero Product Composition Slider Initialization
   */
  function initHeroStage(container) {
    var scope = container || document;
    var hstage = scope.querySelector('.hstage');
    if (!hstage) return;

    // Prevent duplicate initialization
    if (hstage.dataset.initialized === 'true') return;
    hstage.dataset.initialized = 'true';

    var slides = [].slice.call(hstage.querySelectorAll('.hslide'));
    var dotsContainer = scope.querySelector('.hdots');
    var dots = dotsContainer ? [].slice.call(dotsContainer.querySelectorAll('button')) : [];
    var currentIndex = 0;
    var timer = null;

    function goToSlide(n) {
      if (!slides.length) return;
      currentIndex = (n + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('on', i === currentIndex);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('on', i === currentIndex);
        dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
      });
    }

    function play() {
      if (!timer && !reduceMotion && slides.length > 1) {
        timer = setInterval(function () {
          goToSlide(currentIndex + 1);
        }, 3800);
      }
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        stop();
        goToSlide(i);
        play();
      });
    });

    hstage.parentElement.addEventListener('mouseenter', stop);
    hstage.parentElement.addEventListener('mouseleave', play);

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          entry.isIntersecting ? play() : stop();
        });
      }, { threshold: 0.2 });
      io.observe(hstage);
    } else {
      play();
    }
  }

  /**
   * Initialize all Purelane components in a section
   */
  function initSection(sectionContainer) {
    if (!sectionContainer) return;
    initScrollReveals(sectionContainer);
    initHeroStage(sectionContainer);
  }

  /**
   * Initial DOMContentLoaded Setup
   */
  function initAll() {
    initScrollReveals(document);
    var heroSections = document.querySelectorAll('.purelane-hero-section');
    heroSections.forEach(function (sec) { initHeroStage(sec); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  /**
   * Shopify Theme Editor Lifecycle Listeners
   */
  document.addEventListener('shopify:section:load', function (event) {
    initSection(event.target);
  });

  document.addEventListener('shopify:section:select', function (event) {
    initSection(event.target);
  });
})();
