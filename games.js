/* ============================================
     DATA GAME PROJECT
     Ganti path gambar sesuai folder screenshot-mu.
  ============================================ */
  const games = {
    shooterroyale: {
      title: "Shooter Royale",
      platform: "Unity • 3D Shooter",
      status: "Done",
      role: "Programmer, tester",
      year: "2026",
      desc: "Battle royale with classic design mechanic and simple AI",
      images: [
        "img/3DSHOOTERROYALE/3DSHOOTERROYALE_1.jpeg",
        "img/3DSHOOTERROYALE/3DSHOOTERROYALE_2.jpeg",
        "img/3DSHOOTERROYALE/3DSHOOTERROYALE_3.jpeg",
      ]
    },
    mysterymorph: {
      title: "Mystery Morph",
      platform: "Unity • Platformer",
      status: "Inprogress",
      role: "Programmer, tester",
      year: "2026",
      desc: "Collect the holy water, overcome obstacle to make it home safely.",
      images: [
        "img/MYSTERYMORPH/screenshot_01.jpeg",
        "img/MYSTERYMORPH/screenshot_02.jpeg",
      ]
    },
    flappybird: {
      title: "Flappy Bird",
      platform: "Unity • Endless Running",
      status: "Done",
      role: "Programmer, tester",
      year: "2026",
      desc: "Test the limits of your accuracy and reflexes as you jump over the obstacles.",
      images: [
        "img/FLAPPYBIRD/flappybird_1.jpeg",
        "img/FLAPPYBIRD/flappybird_2.jpeg",
      ]
    },
    rlgl: {
      title: "Red Light Green Light",
      platform: "Unity • 3D • Arcade",
      status: "Done",
      role: "Programmer, tester",
      year: "2026",
      desc: "Inspired by the 'Squid Game' series. Advance to the finish line, but be careful when you move—or you die.",
      images: [
        "img/RLGL/rlgl_01.jpeg",
        "img/RLGL/rlgl_02.jpeg",
      ]
    },
    glassbridge: {
      title: "Glass Bridge",
      platform: "Unity • 3D • Arcade",
      status: "Done",
      role: "Programmer, tester",
      year: "2026",
      desc: "Inspired by the 'Squid Game' series. Be careful where you step; you never know when you might fall.",
      images: [
        "img/GLASSBRIDGE/glassbridge_01.jpeg",
        "img/GLASSBRIDGE/glassbridge_02.jpeg",
        "img/GLASSBRIDGE/glassbridge_03.jpeg",
      ]
    },
    shadowmemories: {
      title: "Shadow Memories",
      platform: "Unity • 2D Platformer",
      status: "In Progress",
      role: "Programmer, tester",
      year: "2026",
      desc: "-",
      images: [
        // "img/SHADOWMEMORIES/screenshot_01.png",
      ]
    },
  };

  /* ============================================
     LOGIC
  ============================================ */
  const params = new URLSearchParams(window.location.search);
  const gameKey = params.get('game');
  const game = games[gameKey];

  const grid = document.getElementById('galleryGrid');
  let currentIndex = 0;
  let imageList = [];

  if (!game) {
    document.getElementById('gameTitle').textContent = "Game Not Found";
    document.getElementById('gameDesc').textContent = "The game project you're looking for doesn't exist.";
  } else {
    document.title = game.title + " — Fikri Portfolio";
    document.getElementById('gameTitle').textContent = game.title;
    document.getElementById('gamePlatform').textContent = game.platform;
    document.getElementById('gameDesc').textContent = game.desc;

    // Meta info (status, role, year)
    document.getElementById('gameMeta').innerHTML = `
      <div class="meta-item"><span class="meta-label">Status</span><span class="meta-value">${game.status}</span></div>
      <div class="meta-item"><span class="meta-label">Role</span><span class="meta-value">${game.role}</span></div>
      <div class="meta-item"><span class="meta-label">Year</span><span class="meta-value">${game.year}</span></div>
      <div class="meta-item"><span class="meta-label">Screenshots</span><span class="meta-value">${game.images.length}</span></div>
    `;

    imageList = game.images;

    // Render screenshots
    imageList.forEach((src, i) => {
      const item = document.createElement('div');
      item.className = 'gallery-item reveal';
      item.innerHTML = `<img src="${src}" alt="${game.title} screenshot ${i+1}" loading="lazy"/>`;
      item.addEventListener('click', () => openLightbox(i));
      grid.appendChild(item);
    });
  }

  /* LIGHTBOX FUNCTIONS */
  function openLightbox(index) {
    currentIndex = index;
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    img.src = imageList[currentIndex];
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(e) {
    if (e && e.target.tagName === 'IMG' && e.target.id !== 'lightboxImg') return;
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }

  function navigateLightbox(e, direction) {
    e.stopPropagation();
    currentIndex = (currentIndex + direction + imageList.length) % imageList.length;
    document.getElementById('lightboxImg').src = imageList[currentIndex];
  }

  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(e, -1);
    if (e.key === 'ArrowRight') navigateLightbox(e, 1);
  });
