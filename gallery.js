/* ============================================
     DATA PROJECT
     Tambahkan gambar baru di sini sesuai folder.
     Path relatif terhadap gallery.html (root).
  ============================================ */
  const projects = {
    hojiro: {
      title: "Hojiro",
      category: "Character",
      desc: "A stylized character design exploring form, silhouette, and material detail. Modeled and rendered in Blender.",
      cover: "img/HOJIRO/HOJIROOVERVIEW.png",
      images: [
        "img/HOJIRO/HOJIROOVERVIEW.png",
        "img/HOJIRO/hojiro_01.png",
        "img/HOJIRO/hojiro_02.png",
        "img/HOJIRO/hojiro_03.png"
      ]
    },
    ironfall: {
      title: "Ironfall",
      category: "Weapon",
      desc: "A fantasy-inspired weapon concept with hard-surface modeling, exploring weight, balance, and detailed ornamentation.",
      cover: "img/IRONFALL/IRONFALLOVERVIEW.png",
      images: [
        "img/IRONFALL/IRONFALLOVERVIEW.png",
        "img/IRONFALL/IRONFALLDETAIL1.png",
        "img/IRONFALL/IRONFALLDETAIL2.png",
        "img/IRONFALL/IRONFALLDETAIL3.png"
      ]
    },
    ironshard: {
      title: "Troll Hunter",
      category: "Weapon",
      desc: "A rugged low-poly weapon designed for stylized game environments. Optimized for real-time rendering.",
      cover: "img/IRONSHARD/IronShard_LowPoly.png",
      images: [
        "img/IRONSHARD/IronShard_LowPoly.png"
      ]
    },
    room: {
      title: "Minimalist Room",
      category: "Environment",
      desc: "An interior environment study focusing on lighting, composition, and minimalistic design language.",
      cover: "img/room/ROOMOVERVIEW.png",
      images: [
        "img/ROOM/ROOMOVERVIEW.png",
        "img/ROOM/ROOMOTHERPERSPECTIVE.png",
        "img/ROOM/ROOMDETAIL.png",
        "img/ROOM/ROOMTABLE.png"
      ]
    },
    primalowl: {
      title: "Primal Owl",
      category: "Character",
      desc: "A creature concept with organic sculpting and detailed feather work. Rendered with dramatic lighting.",
      cover: "img/PRIMALOWL/PRIMAL_OWL.png",
      images: [
        "img/PRIMALOWL/PRIMAL_OWL.png"
      ]
    }
  };

  /* ============================================
     LOGIC
  ============================================ */
  const params = new URLSearchParams(window.location.search);
  const projectKey = params.get('project');
  const project = projects[projectKey];

  const grid = document.getElementById('galleryGrid');
  let currentIndex = 0;
  let imageList = [];

  if (!project) {
    document.getElementById('galleryTitle').textContent = "Project Not Found";
    document.getElementById('galleryDesc').textContent = "The project you're looking for doesn't exist. Please go back and try again.";
  } else {
    document.title = project.title + " — Fikri Portfolio";
    document.getElementById('galleryTitle').textContent = project.title;
    document.getElementById('galleryCategory').textContent = project.category;
    document.getElementById('galleryDesc').textContent = project.desc;

    imageList = project.images;

    // Render semua gambar
    imageList.forEach((src, i) => {
      const item = document.createElement('div');
      item.className = 'gallery-item reveal';
      item.innerHTML = `<img src="${src}" alt="${project.title} ${i+1}" loading="lazy"/>`;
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
    // Hanya tutup jika klik di area background atau tombol close
    if (e && e.target.tagName === 'IMG' && e.target.id !== 'lightboxImg') return;
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }

  function navigateLightbox(e, direction) {
    e.stopPropagation();
    currentIndex = (currentIndex + direction + imageList.length) % imageList.length;
    document.getElementById('lightboxImg').src = imageList[currentIndex];
  }

  // Navigasi keyboard
  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(e, -1);
    if (e.key === 'ArrowRight') navigateLightbox(e, 1);
  });
