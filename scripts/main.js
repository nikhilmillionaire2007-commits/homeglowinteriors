document.addEventListener('DOMContentLoaded', () => {

  // Navbar blur on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu
  const hamburger = document.getElementById('hamburger-menu');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
      });
    });
  }

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        
        // Text animation stagger
        if (entry.target.classList.contains('text-animate')) {
          const lines = entry.target.querySelectorAll('.line');
          let baseDelay = 0;
          if (entry.target.classList.contains('hero-headline')) {
              baseDelay = 200;
          }
          lines.forEach((line, index) => {
            line.style.transitionDelay = `${baseDelay + index * 80}ms`;
          });
          entry.target.classList.add('is-visible');
        } 
        // Number count up
        else if (entry.target.classList.contains('count-up')) {
          startCountUp(entry.target);
        } 
        // Standard fade/scale
        else {
          entry.target.classList.add('is-visible');
        }
        
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe text lines
  document.querySelectorAll('.text-animate').forEach(el => observer.observe(el));
  
  // Observe generic scroll elements
  document.querySelectorAll('.scroll-animate, .scroll-animate-img, .scroll-animate-img-up').forEach(el => observer.observe(el));

  // Count up function
  function startCountUp(element) {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const duration = 1500; // 1.5s
    const stepTime = Math.abs(Math.floor(duration / target));
    let current = 0;
    
    // For large numbers, cap the step size
    const step = target > 100 ? Math.ceil(target / (duration / 16)) : 1;
    
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = current;
      }
    }, stepTime > 16 ? stepTime : 16);
  }

  // Observe count-ups
  document.querySelectorAll('.count-up').forEach(el => observer.observe(el));

  // Reviews Marquee - HTML structure already duplicated in JS
  const marqueeTrack = document.getElementById('marquee-track');
  const reviewCardsHTML = `
          <div class="review-card">
            <div class="review-top">
              <span class="review-name">Aditya Dugar</span>
              <svg class="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="22px" height="22px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
            </div>
            <div class="review-location">Sector 50, Noida</div>
            <div class="review-stars">★★★★★</div>
            <p class="review-body">"Architects Incorporate handled our residential elevation drawings with incredible precision. Their team coordinated with NOIDA Authority approvals seamlessly. Highly professional and detail-oriented."</p>
          </div>
          <div class="review-card">
            <div class="review-top">
              <span class="review-name">Yusuf Khan</span>
              <svg class="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="22px" height="22px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
            </div>
            <div class="review-location">Greater Noida West</div>
            <div class="review-stars">★★★★★</div>
            <p class="review-body">"The working drawings delivered for our commercial plot were flawless. Every measurement, every detail &mdash; perfectly aligned. Approval came through without a single revision."</p>
          </div>
          <div class="review-card">
            <div class="review-top">
              <span class="review-name">Jonathan Mathew</span>
              <svg class="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="22px" height="22px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
            </div>
            <div class="review-location">Indirapuram, Ghaziabad</div>
            <div class="review-stars">★★★★★</div>
            <p class="review-body">"We hired them for our showroom planning drawing and the result exceeded expectations. Clean concepts, timely delivery, and full GDA approval support."</p>
          </div>
          <div class="review-card">
            <div class="review-top">
              <span class="review-name">Anthony Roberts</span>
              <svg class="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="22px" height="22px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
            </div>
            <div class="review-location">Sector 18, Noida</div>
            <div class="review-stars">★★★★★</div>
            <p class="review-body">"Their architectural team understood our brief immediately. The elevation drawing they produced for our office space is being praised by every visitor. Outstanding work."</p>
          </div>
          <div class="review-card">
            <div class="review-top">
              <span class="review-name">Priya Sharma</span>
              <svg class="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="22px" height="22px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
            </div>
            <div class="review-location">Sector 62, Noida</div>
            <div class="review-stars">★★★★★</div>
            <p class="review-body">"I worked with Architects Incorporate on my dream villa. From planning to authority approval, every step was handled with care. Couldn't recommend them more."</p>
          </div>
          <div class="review-card">
            <div class="review-top">
              <span class="review-name">Rohan Mehta</span>
              <svg class="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="22px" height="22px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
            </div>
            <div class="review-location">Vaishali, Ghaziabad</div>
            <div class="review-stars">★★★★★</div>
            <p class="review-body">"Got my MDA approval drawings done here. The accuracy and compliance knowledge they bring is rare. Saved us months of back-and-forth with the authority."</p>
          </div>
          <div class="review-card">
            <div class="review-top">
              <span class="review-name">Karan Bhatia</span>
              <svg class="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="22px" height="22px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
            </div>
            <div class="review-location">Sector 76, Noida</div>
            <div class="review-stars">★★★★★</div>
            <p class="review-body">"Architects Incorporate designed and delivered the working drawings for our café. The bespoke detailing and authority documentation made everything smooth from planning to execution."</p>
          </div>
  `;
  
  if (marqueeTrack) {
    marqueeTrack.innerHTML = reviewCardsHTML + reviewCardsHTML; // Duplicate to loop
  }

  // Floating Widget Logic
  const widgetBubble = document.getElementById('widget-bubble');
  const widgetCard = document.getElementById('widget-card');
  const widgetMinimize = document.getElementById('widget-minimize');

  function openWidget() {
    if (widgetCard) widgetCard.classList.add('is-open');
  }

  function closeWidget() {
    if (widgetCard) {
      widgetCard.classList.remove('is-open');
      sessionStorage.setItem('gitWidgetMinimized', 'true');
    }
  }

  if (widgetBubble) widgetBubble.addEventListener('click', openWidget);
  if (widgetMinimize) widgetMinimize.addEventListener('click', closeWidget);

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (widgetCard && widgetCard.classList.contains('is-open')) {
      if (!widgetCard.contains(e.target) && !widgetBubble.contains(e.target)) {
        closeWidget();
      }
    }
  });

  // Auto open logic
  if (!sessionStorage.getItem('gitWidgetMinimized') && !sessionStorage.getItem('gitWidgetAutoOpened')) {
    setTimeout(() => {
      openWidget();
      sessionStorage.setItem('gitWidgetAutoOpened', 'true');
    }, 5000);
  }

});
