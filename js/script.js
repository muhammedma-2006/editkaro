(function(){
  // ---------- portfolio data ----------
  const CATEGORY_META = {
    'short-form': { label:'Short-Form', grad:['#ff4d5e','#c53a49'] },
    'long-form':  { label:'Long-Form',  grad:['#4d6bff','#7a3ac5'] },
    'gaming':     { label:'Gaming',     grad:['#28c4b0','#1a7ad9'] },
    'football':   { label:'Football Edits', grad:['#3ec95e','#0e6b2f'] },
    'ecommerce':  { label:'eCommerce Ads', grad:['#ffd23f','#ff8a3d'] },
    'documentary':{ label:'Documentary', grad:['#6c7280','#2d323e'] },
    'grading':    { label:'Color Grading', grad:['#28c4b0','#ff8a3d'] },
    'anime':      { label:'Anime', grad:['#ff5fa2','#7a3ac5'] },
    'ads':        { label:'Ads', grad:['#ff4d5e','#ff8a3d'] },
  };

  const PROJECTS = [
    {cat:'short-form', title:'Reel Rush — Fashion Drop', desc:'A 9-second hook-first reel edited for a streetwear launch, built for maximum scroll-stop on Instagram.', code:'00:00:09:12'},
    {cat:'short-form', title:'Weekend Recap Series', desc:'Fast-cut weekly recap format for a lifestyle creator, optimized for TikTok watch-time.', code:'00:00:14:03'},
    {cat:'long-form', title:'Founder Story: 12 Minutes', desc:'A long-form YouTube documentary-style interview edit with layered B-roll and pacing beats.', code:'00:12:04:20'},
    {cat:'long-form', title:'Studio Vlog Ep. 04', desc:'Narrative vlog edit with dynamic chaptering and motion-graphic lower thirds.', code:'00:09:41:07'},
    {cat:'gaming', title:'Clutch Compilation Vol. 3', desc:'Beat-synced gaming montage with kill-cam callouts and impact-frame freezes.', code:'00:03:22:15'},
    {cat:'gaming', title:'Stream Highlights Reel', desc:'Weekly highlight reel cut from 6 hours of stream footage down to 90 seconds of peak moments.', code:'00:01:30:00'},
    {cat:'football', title:'Matchday Highlights', desc:'Full-match highlight package with graded slow-motion goals and crowd-reaction cutaways.', code:'00:04:18:09'},
    {cat:'football', title:'Player Skill Reel', desc:'Agency-ready skill showcase edit built for a player\'s social media and scouting profile.', code:'00:02:05:11'},
    {cat:'ecommerce', title:'Product Launch: Sneaker Drop', desc:'Performance-driven eCommerce ad cut in three lengths for paid social testing.', code:'00:00:30:00'},
    {cat:'ecommerce', title:'D2C Skincare Bundle', desc:'UGC-style ad edit combining testimonial clips with clean product macro shots.', code:'00:00:24:18'},
    {cat:'documentary', title:'The Artisan — Short Doc', desc:'Observational documentary edit following a craftsman, graded for a warm, textured look.', code:'00:07:12:02'},
    {cat:'grading', title:'Teal &amp; Orange Feature Grade', desc:'Full cinematic grade pass on a short film, balancing skin tones against a teal-orange palette.', code:'00:00:00:00'},
    {cat:'grading', title:'Moody Night Grade', desc:'Low-key nighttime color pass for a music video, crushing blacks while protecting neon highlights.', code:'00:00:00:00'},
    {cat:'anime', title:'AMV: Frame by Frame', desc:'Beat-matched anime music video with motion-tracked effects and impact frames.', code:'00:02:48:06'},
    {cat:'anime', title:'Fan Edit — Arc Recap', desc:'Recap-style anime edit condensing a story arc into a tightly paced highlight reel.', code:'00:03:15:19'},
    {cat:'ads', title:'App Install Campaign', desc:'Direct-response ad edit with on-screen captions and CTA overlays for paid performance.', code:'00:00:15:00'},
    {cat:'ads', title:'Brand Film: 60 Seconds', desc:'Hero brand film cut for a broadcast-style campaign, paced for emotional build.', code:'00:01:00:00'},
  ];

  const grid = document.getElementById('grid');
  const clipTrack = document.getElementById('clipTrack');
  const playhead = document.getElementById('playhead');
  const timecodeLabel = document.getElementById('timecodeLabel');
  const clipCount = document.getElementById('clipCount');
  const clips = Array.from(clipTrack.querySelectorAll('.clip'));

  function svgGradId(i){ return 'g'+i; }

  function makeThumb(project, idx){
    const meta = CATEGORY_META[project.cat];
    return `
      <div class="thumb" style="background:linear-gradient(135deg, ${meta.grad[0]}, ${meta.grad[1]})">
        <div class="scan"></div>
        <div class="cat-tag">${meta.label}</div>
        <div class="code">${project.code}</div>
        <div class="play-btn"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
      </div>`;
  }

  function render(filter){
    grid.innerHTML = '';
    const items = PROJECTS.filter(p => filter === 'all' || p.cat === filter);
    if(items.length === 0){
      grid.innerHTML = '<div class="empty-state">No clips on this track yet.</div>';
      clipCount.textContent = '0 clips';
      return;
    }
    items.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.animationDelay = (i * 0.05) + 's';
      card.innerHTML = makeThumb(p, i) + `
        <div class="card-info">
          <h3>${p.title}</h3>
          <p>${CATEGORY_META[p.cat].label}</p>
        </div>`;
      card.addEventListener('click', () => openLightbox(p));
      grid.appendChild(card);
    });
    clipCount.textContent = items.length + (items.length === 1 ? ' clip' : ' clips');
  }

  function setPlayhead(index, total){
    const pct = total <= 1 ? 0 : (index / (total - 1)) * 100;
    playhead.style.left = pct + '%';
  }

  clips.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      clips.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const label = filter === 'all' ? 'ALL CLIPS' : CATEGORY_META[filter].label.toUpperCase();
      timecodeLabel.textContent = `00:0${i}:00:00 — ${label}`;
      setPlayhead(i, clips.length);
      render(filter);
    });
  });

  // ---------- lightbox ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxThumb = document.getElementById('lightboxThumb');
  const lightboxCat = document.getElementById('lightboxCat');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');

  function openLightbox(project){
    const meta = CATEGORY_META[project.cat];
    lightboxThumb.style.background = `linear-gradient(135deg, ${meta.grad[0]}, ${meta.grad[1]})`;
    lightboxCat.textContent = meta.label;
    lightboxTitle.textContent = project.title;
    lightboxDesc.textContent = project.desc + ' — full preview coming soon in the client showcase.';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeLightbox(); });

  // ---------- mobile menu ----------
  const menuBtn = document.getElementById('menuBtn');
  const mobilePanel = document.getElementById('mobilePanel');
  menuBtn.addEventListener('click', () => mobilePanel.classList.toggle('open'));
  mobilePanel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobilePanel.classList.remove('open')));

  // ---------- init ----------
  render('all');
  setPlayhead(0, clips.length);

  // ---------- scroll reveal ----------
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.band, .cta-section').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
})();