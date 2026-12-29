/* Header JS Starts */
$(document).ready(function() {
  // SCRIPT FOR: On Desktop, Open Submenu + add blur effect + add/remove body scroll
  // ----- Starts Here -----
   function initSubmenu() {
    const navWraps = document.querySelectorAll('.hs-nav-wrap');
    const submenus = document.querySelectorAll('.hs-submenu');
    const navItems = document.querySelectorAll('.hs-nav-item');
    let timer;
    const toggleSubmenu = (submenuToShow, parentWrap) => {
      submenus.forEach(submenu => submenu.classList.remove('show'));
      if (submenuToShow) submenuToShow.classList.add('show');
      updateSubmenuStatus(parentWrap);
    };
    const updateSubmenuStatus = (parentWrap) => {
      const hasOpenSubmenu = Array.from(submenus).some(submenu => submenu.classList.contains('show'));
      parentWrap.classList.toggle('show-ul', hasOpenSubmenu);
      document.body.classList.toggle('no-scroll', hasOpenSubmenu);
    };
    navWraps.forEach(navWrap => {
      const wrapSubmenus = navWrap.querySelectorAll('.hs-submenu');
      const wrapNavItems = navWrap.querySelectorAll('.hs-nav-item');
      wrapNavItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
          clearTimeout(timer);
          toggleSubmenu(item.querySelector('.hs-submenu'), navWrap);
        });
        item.addEventListener('mouseleave', () => {
          timer = setTimeout(() => toggleSubmenu(null, navWrap), 200);
        });
      });
      document.addEventListener('mousemove', (e) => {
        if (e.clientX > window.innerWidth / 2) {
          toggleSubmenu(null, navWrap);
        }
      });
    });
  }
  if (window.innerWidth > 740) initSubmenu();
  window.addEventListener('resize', () => {
    if (window.innerWidth > 740) initSubmenu();
  });
  // ----- Ends Here -----

  
  
  // SCRIPT FOR: Check Window size, if less than 740 (on mobile), Then add the SVG icon to the menu items having submenu only
  // ----- Starts Here -----
  function checkWindowSize() {
    if ($(window).innerWidth() <= 740) {
      $('.hs-nav-item').each(function () {
        if ($(this).find('.hs-submenu').length > 0) {
          if ($(this).find('.hs-nav-link svg').length === 0) {
            const svg = `<svg width="18" height="18" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path fill-rule="evenodd" clip-rule="evenodd" d="M1.7002 4.40007L2.30023 3.6001L6.00014 6.3753L9.70029 3.60027L10.3003 
                           4.40028L6.00011 7.62532L1.7002 4.40007Z" fill="#fff"></path>
                         </svg>`;
            $(this).find('.hs-nav-link').append(svg);
          }
        }
      });
    } else {
      $('.hs-nav-link svg').remove();
    }
  }
  checkWindowSize();
  $(window).resize(function () {
    checkWindowSize();
  });
  // ----- Ends Here -----

  

  // SCRIPT FOR: Mobile Menu Open/close + Mobile Menu Submenu Open/close
  // ----- Starts Here -----
  if (window.innerWidth < 740) {
    $('.header-static .mobile-menu-btn').click(function() {
        $('.header-static ul.hs-nav-wrap').toggleClass('show');
        $(this).toggleClass('active');
        $('body').toggleClass('mobile-menu-on');   
        $('.header-static .menu-icon-view').toggle();
        $('.header-static .close-icon-view').toggle();
    });
    $('.header-sticky .mobile-menu-btn').click(function() {
        $('.header-sticky ul.hs-nav-wrap').toggleClass('show');
        $(this).toggleClass('active');
        $('body').toggleClass('mobile-menu-on');   
        $('.header-sticky .menu-icon-view').toggle();
        $('.header-sticky .close-icon-view').toggle();
    });
    $('.header-static .hs-nav-wrap a.hs-nav-link').on('click', function(e) {
        const $clickedLink = $(this);
        const $submenu = $clickedLink.siblings('.hs-submenu');
        if ($submenu.length > 0){
          e.preventDefault();
        }
        const isSubmenuOpen = $submenu.hasClass('show');
        $('.header-static .hs-submenu').slideUp(300).removeClass('show'); 
        $('.header-static .hs-nav-link').removeClass('active');
        if (!isSubmenuOpen) {
            $submenu.slideDown(300).addClass('show');
            $clickedLink.addClass('active');
        }
    });
    $('.header-sticky .hs-nav-wrap a.hs-nav-link').on('click', function(e) {
        const $clickedLink = $(this);
        const $submenu = $clickedLink.siblings('.hs-submenu');
        if ($submenu.length > 0){
          e.preventDefault();
        }
        const isSubmenuOpen = $submenu.hasClass('show');
        $('.header-sticky .hs-submenu').slideUp(300).removeClass('show'); 
        $('.header-sticky .hs-nav-link').removeClass('active');
        if (!isSubmenuOpen) {
            $submenu.slideDown(300).addClass('show');
            $clickedLink.addClass('active');
        }
    });
  }
  // ----- Ends Here -----
  

  
  // SCRIPT FOR: Set opacity for others to 0.5, and the hovered item to 1
  // ----- Starts Here -----
  const menuItems = document.querySelectorAll('.hs-submenu-item');
  menuItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        menuItems.forEach(otherItem => {
            otherItem.style.opacity = otherItem === item ? '1' : '0.5';
        });
    });
    item.addEventListener('mouseleave', () => {
        menuItems.forEach(otherItem => {
            otherItem.style.opacity = '1';
        });
    });
  });
  // ----- Ends Here -----

  

  // SCRIPT FOR: Showing Sticky Header Navingation with slide down and up Effect
  // ----- Starts Here -----
  const stickyHeader = document.querySelector('.header-sticky');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > window.innerHeight + window.innerHeight/2) {
      if (currentScroll < lastScroll) {
        stickyHeader.classList.add('sticky-visible');
      } else {
        stickyHeader.classList.remove('sticky-visible');
      }
    } else {
      stickyHeader.classList.remove('sticky-visible');
    }
    lastScroll = currentScroll;
  });
  // ----- Ends Here -----

   
});
/* Header JS Ends */




/* animated hero banner JS Ends */
gsap.registerPlugin(ScrollTrigger);

  $(document).ready(function () {

    if (window.innerWidth > 740) {
      gsap.fromTo(".ih-mask-maskwrap", {
        transform: 'translateZ(0) scale(4)', // Starting position
      }, {
        transform: 'translateZ(0) scale(0.8)', // Ending position
        scrollTrigger: {
          trigger: ".immersive-hero-labels",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        }
      });
    } else {
      gsap.fromTo(".ih-mask-maskwrap", {
        transform: 'translateZ(0) scale(2.2)', // Starting position
      }, {
        transform: 'translateZ(0) scale(0.6)', // Ending position
        scrollTrigger: {
          trigger: ".immersive-hero-labels",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        }
      });
    }

    gsap.fromTo(
      ".immersive-hero-button-container",
      {
        opacity: 0, // Starting opacity
        pointerEvents: "none", // Starting pointer-events
      },
      {
        opacity: 1, // Ending opacity
        pointerEvents: "auto", // Ending pointer-events
        scrollTrigger: {
          trigger: ".ih-label-three", // Element triggering the animation
          start: "top top", // Start when `.ih-label-three` reaches the top of the viewport
          end: "bottom top", // Animation duration (scrolling range)
          scrub: true, // Smooth scrubbing effect
          toggleActions: "play none none reverse", // Persist at the final state until user scrolls back
        },
      }
    );

    gsap.fromTo(
      ".ih-mask-videowrap",
      {
        opacity: 0, // Starting opacity
      },
      {
        opacity: 1, // Ending opacity
        scrollTrigger: {
          trigger: ".ih-label-three", // Element triggering the animation
          start: "top top", // Start when `.ih-label-three` reaches the top of the viewport
          end: "bottom top", // Animation duration (scrolling range)
          scrub: true, // Smooth scrubbing effect
          toggleActions: "play none none reverse", // Persist at the final state until user scrolls back
        },
      }
    );

    // Modal Box video Script
    $('.ib_watch_btn').click(function () {
        $('.ib_popup_video').addClass('display_video');

        const video = $('.ib_popup_video video')[0];
        if (video) {
            setTimeout(() => {
                video.play();
            }, 100); // Slight delay to ensure smooth transition
        }
      
    });
    
    $('.ib_close_video').click(function () {
        closeVideo();
    });

     $('.ib_overlay').click(function () {
        closeVideo();
    });
    
    function closeVideo() {
        $('.ib_popup_video').removeClass('display_video');
        const video = $('.ib_popup_video video')[0];
        if (video) {
            video.pause(); 
            video.currentTime = 0; 
        }
    }

  });
/* animated hero banner JS Ends */


// Banner JS Starts
  document.addEventListener('DOMContentLoaded', () => {

    const modal = document.getElementById('bs_video_modal');
    const video = document.getElementById('bs_video_modalVideo');
    const openBtn = document.getElementById('bs_openModalBtn');
    const closeBtn = document.getElementById('bs_closeModalBtn');

    // Remove controls for mobile
    const handleResize = () => {
      const isMobile = window.innerWidth <= 740;
      if (isMobile) {
        video.removeAttribute('controls');
      } else {
        video.setAttribute('controls', 'controls');
      }
    };

    // Handle resize and initial setup
    handleResize();
    window.addEventListener('resize', handleResize);


    openBtn.addEventListener('click', () => {
        modal.style.zIndex = '9999'; // Bring the modal to the front
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            video.play(); // Play video after modal is fully opened
        }, 100); // Slight delay to ensure smooth transition
    });

    closeBtn.addEventListener('click', () => {
        video.pause();
        video.currentTime = 0; // Reset the video
        modal.classList.remove('active');
        document.body.style.overflow = '';
        // Reset z-index after the closing animation is complete
        setTimeout(() => {
            modal.style.zIndex = '-1';
        }, 500); // Match the transition duration in CSS
    });
  });
// Banner JS Ends



// Animated Steps Video JS Starts

// Desktop GSAP Code starts
  if (window.innerWidth > 1000) {
  
  // Register the ScrollTrigger plugin for controlling animations based on scroll position
  gsap.registerPlugin(ScrollTrigger);


  gsap.fromTo(".SectionFeaturedVideoDesktop__Intro h1-large", {
    top: "10%", // Starting position
  }, {
    top: "50%", // Ending position
    scrollTrigger: {
      trigger: ".SectionFeaturedVideoDesktop__Intro", // Element that triggers the animation
      start: "top+10% bottom", // Start when the top of the trigger element hits the bottom of the viewport
      end: "bottom bottom", // End when the bottom of the trigger element hits the bottom of the viewport
      scrub: true, // Smoothly animate with scroll progress
    }
  });


  let videoSlideTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".Section__Wrapper",
      start: "top bottom", // Starts when the title's center is at the center of the viewport
      end: "bottom bottom", // Extend the end point further to make the animation slower
      scrub: true, // Smoothly sync the animation with the scroll position
      // pin: ".SectionFeaturedVideoDesktop__Wrapper", // Pin the section when the video is visible
      // pinSpacing: false, // Prevent extra space from being added below the video
    }
  });


  // Set initial styles for scale, border-radius, and Y position
  gsap.set(".SectionFeaturedVideoDesktop__VideoWrapper", {
    scale: 0.9, // Initial scale
    borderRadius: "20px", // Initial border radius
    // y: "0%", // Initial Y position
  });

  videoSlideTimeline.addLabel('start')
    // .to(".SectionFeaturedVideoDesktop__VideoWrapper", {
      // y: "-100%", // Move the video wrapper up by 100% of its height
      // duration: 1, // Duration for the animation
    // })
    .to(".SectionFeaturedVideoDesktop__VideoWrapper", {
      scale: 1, // Scale to 1
      borderRadius: "0px", // Change border radius to 0px
      duration: 1, // Duration for the animation
      immediateRender: false,
      // onComplete: () => {
      //   gsap.set(".SectionFeaturedVideoDesktop__VideoWrapper", { y: "-100%" }); // Set final position to -100% to keep it there
      // },
      scrollTrigger: {
        trigger: ".SectionFeaturedVideoDesktop__Wrapper", // Ensure this triggers only after the video is out of view
        start: "top 65%", // Trigger when the top of the video wrapper hits the top of the viewport
        end: "+=100%", // Keep it active for a little longer to ensure the animations are noticeable
        scrub: true, // Smoothly sync the animation with the scroll position
      }
    });

  // ScrollTrigger for the pin
  gsap.to(".SectionFeaturedVideoDesktop__Wrapper", {
    scrollTrigger: {
      trigger: ".SectionFeaturedVideoDesktop__Wrapper", // The element that triggers the pin
      start: "top top", // Pin the section when the top of the wrapper reaches the top of the viewport
      end: "+=650%",
      pin: true, // Pin the section when the start point is reached
      // pinSpacing: false, // Prevent additional space after pinning
    }
  });
    
  // Control video playback based on scroll
  gsap.to(".Video__VideoElem", {
    scrollTrigger: {
      trigger: ".SectionFeaturedVideoDesktop__Wrapper", // The element that triggers the animation
      start: "top 65%", // Animation starts when the center of the wrapper is at the center of the viewport
      end: "+=700%", // Animation ends after scrolling 700% beyond the start point
      scrub: true, // Smoothly sync the animation with the scroll position
      onUpdate: (self) => { // Callback function that runs during updates of the scroll trigger
        const video = document.querySelector(".Video__VideoElem"); // Select the video element
  
        if (self.progress === 1) { 
          // Lock the video at the last frame
          video.currentTime = video.duration; 
        } else { 
          // Update the video's current time based on scroll progress
          video.currentTime = video.duration * self.progress; 
        }
  
        // Calculate scale and border radius based on scroll progress
        const scaleValue = gsap.utils.clamp(0.9, 1, 1 - (0.1 * (self.progress - 0.9) / 0.1)); // Scale from 1 to 0.9 towards the end of the scroll
        const borderRadiusValue = gsap.utils.clamp(0, 20, 20 * (self.progress - 0.9) / 0.1); // Sync with scale
  
        // Update the scale and border radius in real-time
        gsap.set(".SectionFeaturedVideoDesktop__Wrapper", {
          scale: scaleValue,
          borderRadius: borderRadiusValue + "px"
        });
      },
      onLeave: () => { // This callback runs when the pinned section is no longer pinned
        const videoWrapper = document.querySelector(".SectionFeaturedVideoDesktop__Wrapper");
        gsap.set(videoWrapper, {
          scale: 0.9, // Set scale to 0.9 when leaving
          borderRadius: "20px" // Set border radius to 20px when leaving
        });
  
        // Lock video at the last frame
        const video = document.querySelector(".Video__VideoElem");
        video.currentTime = video.duration;
      },
      onEnterBack: (self) => { // This callback runs when the user scrolls back into the pinned section
        const videoWrapper = document.querySelector(".SectionFeaturedVideoDesktop__Wrapper");
  
        // Reset scale and border radius based on scroll progress
        const scrollProgress = 1 - self.progress; // Inverse the scroll progress for entering back
  
        // Calculate scale and border radius based on scroll progress
        const scaleValue = gsap.utils.clamp(0.9, 1, 0.9 + (0.1 * scrollProgress)); // Scale from 0.9 to 1
        const borderRadiusValue = gsap.utils.clamp(0, 20, 20 * scrollProgress); // Border radius from 20px to 0px
  
        // Update the scale and border radius in real-time
        gsap.set(videoWrapper, {
          scale: scaleValue,
          borderRadius: borderRadiusValue + "px"
        });
      }
    }
  });



  // Parameters for customization
  const params = {
    fadeDuration: 1, // Duration for fade in/out (seconds)
    fadeDelay: 1, // Delay between title animations (seconds)
    scrollGap: 170, // Scroll gap between titles (percent)
    scrubSpeed: 0.2 // Scrub speed for ScrollTrigger
  };

  // Get all titles and set their initial state
  const titles = gsap.utils.toArray('.title');
  titles.forEach(title => {
    gsap.set(title, { opacity: 0 }); // Set initial state for each title
  });

  // Create a ScrollTrigger for each title with gaps
  // Adjust the ScrollTrigger timeline for the last title
  titles.forEach((title, i) => {
    const isLastTitle = (i === titles.length - 1); // Check if it's the last title
  
    const fadeInTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".SectionFeaturedVideoDesktop__VideoWrapper",
        start: `top+=${(i * params.scrollGap)}% top`,
        end: isLastTitle ? `+=230%` : `top+=${((i + 1) * params.scrollGap)}% top`,
        scrub: params.scrubSpeed,
      }
    });
  
    // Fade in the title
    fadeInTimeline.fromTo(title, 
      { opacity: 0 }, 
      { opacity: 1, duration: params.fadeDuration }
    );
  
    // Fade out the title
    fadeInTimeline.to(
      title,
      { opacity: 0, duration: params.fadeDuration },
      `<+=${params.fadeDelay}` // Ensure a delay before fade-out starts
    );
  });

}
// Desktop GSAP Code Ends 


  
// Mobile GSAP Animation Starts Here
if (window.innerWidth <= 1000) {

  const videoTextWrapMobile = document.querySelector('.swvam-videotext-wrap');
  const titlesMobile = videoTextWrapMobile.querySelectorAll('h1-large');

  // Loop through each title to set up fade in/out animations
  titlesMobile.forEach((title, index) => {
    
    if (index < titlesMobile.length) {

    gsap.timeline({
      scrollTrigger: {
        trigger: title,       // The element to observe
        start: "top 55%",     // Animation starts when top of element hits 50% of the viewport
        end: "top 5%",       // Animation ends when top of element hits 5% of the viewport
        scrub: true,          // Sync animation with scroll
      }
    })
    .fromTo(
        title,
        { opacity: 0 },       // Explicitly set initial state to opacity: 0
        { opacity: 1 }        // Transition to opacity: 1
      )
      .to(title, { opacity: 0 }); // Transition back to opacity: 0
    
    }
    
  });

}
// Animated Steps Video JS Ends


// Discover section JS Starts
jQuery(document).ready(function() {
  jQuery('.dp-item').hover(function() {
    jQuery('.dp-item').not(this).find('.dpi-info p').fadeOut(200);
  }, function() {
    jQuery('.dpi-info p').fadeIn(200);
  });
});
// Discover section JS Ends