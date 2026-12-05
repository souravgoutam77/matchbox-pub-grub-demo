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

  // 1. Real Nightlife Photo Slider (Touch-swipe + Arrow buttons)
  const vibeSlides = document.getElementById('vibeSlides');
  const vibeWrap = vibeSlides?.parentElement;
  const vibeCaptions = [
    { title: 'Wood-Furnished Club Floor', tag: 'Hauz Khas Village • 3rd Floor' },
    { title: 'Late-Night Bar & DJ Energy', tag: 'Live Sets & Craft Cocktails' },
    { title: 'Rooftop Overlooking Deer Park', tag: 'Sundowners & Happy Hours' },
    { title: 'Intimate Booths & Party Vibe', tag: 'Open Till Midnight' },
    { title: 'Karaoke & Live Acoustics', tag: 'Weekly Gigs at Matchbox' }
  ];
  const realPhotos = (data.ambienceImages || []).slice(0, 5);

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

    document.getElementById('vibePrev')?.addEventListener('click', () => {
      if (!vibeWrap) return;
      if (vibeWrap.scrollLeft <= 10) {
        vibeWrap.scrollTo({ left: vibeWrap.scrollWidth, behavior: 'smooth' });
      } else {
        vibeWrap.scrollBy({ left: -vibeWrap.clientWidth, behavior: 'smooth' });
      }
    });
    document.getElementById('vibeNext')?.addEventListener('click', () => {
      if (!vibeWrap) return;
      if (vibeWrap.scrollLeft + vibeWrap.clientWidth >= vibeWrap.scrollWidth - 10) {
        vibeWrap.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        vibeWrap.scrollBy({ left: vibeWrap.clientWidth, behavior: 'smooth' });
      }
    });
  }

  // 2. Kitchen & Bar Horizontal Dish Slider (Touch-swipe + Arrow buttons)
  const dishTrack = document.getElementById('dishSliderTrack');
  const dishViewport = dishTrack?.parentElement;
  const featuredDishes = [
    { title: 'Steaming Tibetan Momos & Tandoor', price: '₹325+', image: 'assets/images/menu-momos-tandoori.jpg' },
    { title: 'Wood-Fired Pizza & Smoked Pours', price: '₹659+', image: 'assets/images/menu-pizza-cocktail.jpg' },
    { title: 'Signature Craft Cocktails', price: 'Happy Hours 12–9 PM', image: 'assets/images/hero-cocktail.jpg' },
    ...(data.menuItems || []).filter((i) => i.image).slice(0, 8)
  ];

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

    document.getElementById('dishPrev')?.addEventListener('click', () => {
      if (!dishViewport) return;
      dishViewport.scrollBy({ left: -298, behavior: 'smooth' });
    });
    document.getElementById('dishNext')?.addEventListener('click', () => {
      if (!dishViewport) return;
      if (dishViewport.scrollLeft + dishViewport.clientWidth >= dishViewport.scrollWidth - 10) {
        dishViewport.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        dishViewport.scrollBy({ left: 298, behavior: 'smooth' });
      }
    });
  }

  // 3. Instagram Reels Horizontal Slider (Touch-swipe + Arrow buttons)
  const reelsTrack = document.getElementById('reelsTrack');
  const reelsViewport = reelsTrack?.parentElement;
  const reels = data.instagramReels || [];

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

    document.getElementById('reelsPrev')?.addEventListener('click', () => {
      if (!reelsViewport) return;
      reelsViewport.scrollBy({ left: -248, behavior: 'smooth' });
    });
    document.getElementById('reelsNext')?.addEventListener('click', () => {
      if (!reelsViewport) return;
      if (reelsViewport.scrollLeft + reelsViewport.clientWidth >= reelsViewport.scrollWidth - 10) {
        reelsViewport.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        reelsViewport.scrollBy({ left: 248, behavior: 'smooth' });
      }
    });
  }

  // 4. Auto-Sliding & Touch-Swipeable Google Reviews Carousel
  const reviewsTrack = document.getElementById('reviewsTrack');
  const revViewport = reviewsTrack?.parentElement;
  const reviews = data.reviews || [];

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

    const getStep = () => {
      const card = reviewsTrack.querySelector('.review-slide');
      return card ? card.offsetWidth + 20 : 340;
    };

    const nextRev = () => {
      if (!revViewport) return;
      if (revViewport.scrollLeft + revViewport.clientWidth >= revViewport.scrollWidth - 10) {
        revViewport.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        revViewport.scrollBy({ left: getStep(), behavior: 'smooth' });
      }
    };

    let revTimer = setInterval(nextRev, 4200);
    if (revViewport) {
      revViewport.addEventListener('mouseenter', () => clearInterval(revTimer));
      revViewport.addEventListener('touchstart', () => clearInterval(revTimer), { passive: true });
      revViewport.addEventListener('mouseleave', () => {
        revTimer = setInterval(nextRev, 4200);
      });
    }

    document.getElementById('revPrev')?.addEventListener('click', () => {
      if (!revViewport) return;
      if (revViewport.scrollLeft <= 10) {
        revViewport.scrollTo({ left: revViewport.scrollWidth, behavior: 'smooth' });
      } else {
        revViewport.scrollBy({ left: -getStep(), behavior: 'smooth' });
      }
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
