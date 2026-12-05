document.addEventListener('DOMContentLoaded', () => {
  const data = window.MATCHBOX_DATA || {
    ambienceImages: [],
    menuItems: [],
    reviews: [],
    instagramReels: []
  };

  // Mobile drawer toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });
  }

  // 1. Real Nightlife Photo Slider
  const vibeSlides = document.getElementById('vibeSlides');
  const vibeCaptions = [
    { title: 'Wood-Furnished Club Floor', tag: 'Hauz Khas Village • 3rd Floor' },
    { title: 'Late-Night Bar & DJ Energy', tag: 'Live Sets & Craft Cocktails' },
    { title: 'Rooftop Overlooking Deer Park', tag: 'Sundowners & Happy Hours' },
    { title: 'Intimate Booths & Party Vibe', tag: 'Open Till Midnight' },
    { title: 'Karaoke & Live Acoustics', tag: 'Weekly Gigs at Matchbox' }
  ];
  const realPhotos = (data.ambienceImages || []).slice(0, 5);
  let vibeIdx = 0;

  if (vibeSlides && realPhotos.length) {
    vibeSlides.innerHTML = realPhotos
      .map((src, i) => {
        const cap = vibeCaptions[i] || { title: 'Matchbox Pub & Grub', tag: 'HKV' };
        return `
          <div class="vibe-slide">
            <img src="${src}" alt="${cap.title}" />
            <div class="vibe-caption">
              <div>
                <span>${cap.tag}</span>
                <h3>${cap.title}</h3>
              </div>
              <a href="gallery.html" class="btn btn-outline" style="padding:8px 14px; font-size:12px;">Open Gallery &rarr;</a>
            </div>
          </div>
        `;
      })
      .join('');

    const updateVibe = () => {
      vibeSlides.style.transform = `translateX(-${vibeIdx * 100}%)`;
    };
    document.getElementById('vibePrev')?.addEventListener('click', () => {
      vibeIdx = (vibeIdx - 1 + realPhotos.length) % realPhotos.length;
      updateVibe();
    });
    document.getElementById('vibeNext')?.addEventListener('click', () => {
      vibeIdx = (vibeIdx + 1) % realPhotos.length;
      updateVibe();
    });
  }

  // 2. Kitchen & Bar Horizontal Dish Slider
  const dishTrack = document.getElementById('dishSliderTrack');
  const featuredDishes = [
    { title: 'Steaming Tibetan Momos & Tandoor', price: '₹325+', image: 'assets/images/menu-momos-tandoori.jpg' },
    { title: 'Wood-Fired Pizza & Smoked Pours', price: '₹659+', image: 'assets/images/menu-pizza-cocktail.jpg' },
    { title: 'Signature Craft Cocktails', price: 'Happy Hours 12–9 PM', image: 'assets/images/hero-cocktail.jpg' },
    ...(data.menuItems || []).filter((i) => i.image).slice(0, 8)
  ];
  let dishOffset = 0;

  if (dishTrack && featuredDishes.length) {
    dishTrack.innerHTML = featuredDishes
      .map(
        (d) => `
        <a href="menu.html" class="dish-slide-card">
          <img src="${d.image}" alt="${d.title}" loading="lazy" />
          <div class="dish-slide-body">
            <h4>${d.title}</h4>
            <span>${d.price || ''}</span>
          </div>
        </a>
      `
      )
      .join('');

    const updateDishSlider = () => {
      const card = dishTrack.querySelector('.dish-slide-card');
      const step = card ? card.offsetWidth + 18 : 298;
      dishTrack.style.transform = `translateX(-${dishOffset * step}px)`;
    };
    document.getElementById('dishPrev')?.addEventListener('click', () => {
      dishOffset = Math.max(0, dishOffset - 1);
      updateDishSlider();
    });
    document.getElementById('dishNext')?.addEventListener('click', () => {
      const maxOffset = Math.max(0, featuredDishes.length - 3);
      dishOffset = dishOffset >= maxOffset ? 0 : dishOffset + 1;
      updateDishSlider();
    });
  }

  // 3. Instagram Reels Horizontal Slider
  const reelsTrack = document.getElementById('reelsTrack');
  const reels = data.instagramReels || [];
  let reelOffset = 0;

  if (reelsTrack && reels.length) {
    reelsTrack.innerHTML = reels
      .map(
        (r) => `
        <a class="reel-card" href="${r.url}" target="_blank" rel="noopener">
          <div class="reel-media">
            <img src="${r.thumb}" alt="${r.title}" loading="lazy" />
            <span class="reel-views">${r.views}</span>
            <div class="reel-play">&#9654;</div>
          </div>
          <div class="reel-info">
            <h4>${r.title}</h4>
            <p>${r.caption}</p>
          </div>
        </a>
      `
      )
      .join('');

    const updateReels = () => {
      reelsTrack.style.transform = `translateX(-${reelOffset * 248}px)`;
    };
    document.getElementById('reelsPrev')?.addEventListener('click', () => {
      reelOffset = Math.max(0, reelOffset - 1);
      updateReels();
    });
    document.getElementById('reelsNext')?.addEventListener('click', () => {
      const maxOffset = Math.max(0, reels.length - 3);
      reelOffset = reelOffset >= maxOffset ? 0 : reelOffset + 1;
      updateReels();
    });
  }

  // 4. Auto-Sliding Google Reviews Carousel
  const reviewsTrack = document.getElementById('reviewsTrack');
  const reviews = data.reviews || [];
  let revIdx = 0;

  if (reviewsTrack && reviews.length) {
    reviewsTrack.innerHTML = reviews
      .map(
        (r) => `
        <article class="review-slide">
          <div class="review-stars">${'&#9733;'.repeat(r.rating)}${'&#9734;'.repeat(5 - r.rating)}</div>
          <p class="review-quote">“${r.text}”</p>
          <div class="review-meta">${r.reviewer} &bull; ${r.date}</div>
        </article>
      `
      )
      .join('');

    const updateRev = () => {
      const card = reviewsTrack.querySelector('.review-slide');
      const step = card ? card.offsetWidth + 20 : 400;
      reviewsTrack.style.transform = `translateX(-${revIdx * step}px)`;
    };

    const nextRev = () => {
      revIdx = revIdx >= reviews.length - 1 ? 0 : revIdx + 1;
      updateRev();
    };

    let revTimer = setInterval(nextRev, 4200);
    const revViewport = reviewsTrack.parentElement;
    if (revViewport) {
      revViewport.addEventListener('mouseenter', () => clearInterval(revTimer));
      revViewport.addEventListener('mouseleave', () => {
        revTimer = setInterval(nextRev, 4200);
      });
    }

    document.getElementById('revPrev')?.addEventListener('click', () => {
      revIdx = revIdx <= 0 ? reviews.length - 1 : revIdx - 1;
      updateRev();
    });
    document.getElementById('revNext')?.addEventListener('click', nextRev);
  }

  // 5. Private Table Reservation Form (Calendar Date + Time)
  const dateInput = document.getElementById('guestDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  const vipForm = document.getElementById('vipForm');
  const bookingStatus = document.getElementById('bookingStatus');
  if (vipForm) {
    vipForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('guestName').value.trim();
      const phone = document.getElementById('guestPhone').value.trim();
      const date = document.getElementById('guestDate').value;
      const time = document.getElementById('guestTime').value;
      const count = document.getElementById('guestCount').value;
      const zone = document.getElementById('guestSeating').value;

      const msg = encodeURIComponent(
        `Hi Matchbox Pub & Grub! Table Enquiry:\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nGuests: ${count}\nZone: ${zone}`
      );
      bookingStatus.style.display = 'block';
      bookingStatus.textContent = `Enquiry ready for ${name} on ${date} at ${time}. Opening WhatsApp...`;
      window.open(`https://wa.me/919958592663?text=${msg}`, '_blank', 'noopener');
    });
  }
});
