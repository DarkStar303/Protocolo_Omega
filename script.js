// Portal Oficial — Protocolo Omega: Rescate Tecnológico
(function () {
  // 1. Control del iframe WebGL (Foco, Pantalla Completa y Reinicio)
  const frame = document.getElementById('gameFrame');
  const wrap = document.getElementById('gameWrap');
  const btnFullscreen = document.getElementById('btnFullscreen');
  const btnReload = document.getElementById('btnReloadGame');

  if (wrap && frame) {
    wrap.addEventListener('click', () => {
      if (frame.contentWindow) frame.contentWindow.focus();
    });
  }

  if (btnFullscreen) {
    btnFullscreen.addEventListener('click', () => {
      try {
        if (frame && frame.contentWindow && frame.contentWindow.unityInstance) {
          frame.contentWindow.unityInstance.SetFullscreen(1);
          frame.contentWindow.focus();
          return;
        }
      } catch (_) {}
      const target = frame || wrap;
      if (target && target.requestFullscreen) target.requestFullscreen();
    });
  }

  if (btnReload && frame) {
    btnReload.addEventListener('click', () => {
      frame.src = 'game/index.html?t=' + Date.now();
    });
  }

  // 2. Selector interactivo de modelos 3D propios en el Hero (Texturizado PBR vs Wireframe)
  const modelData = {
    x01_tex: {
      src: 'media/shots/x01_tex.jpg',
      title: 'UNIDAD X-01 (PROTAGONISTA)',
      desc: 'Modelo 3D propio con texturas PBR y 6 animaciones integradas en Unity 6'
    },
    x01_wire: {
      src: 'media/shots/x01_wire.jpg',
      title: 'UNIDAD X-01 — TOPOLOGÍA / WIREFRAME',
      desc: 'Malla poligonal 3D articulada con esqueleto para locomoción, sigilo y disparo EMP'
    },
    guard_tex: {
      src: 'media/shots/guard_tex.jpg',
      title: 'BOT GUARDIA CORRUPTO (ENEMIGO)',
      desc: 'Androide centinela de NÉMESIS con sensor óptico Raycast y máquina de estados NavMesh'
    },
    guard_wire: {
      src: 'media/shots/guard_wire.jpg',
      title: 'BOT GUARDIA CORRUPTO — WIREFRAME',
      desc: 'Malla 3D propia con animaciones de patrullaje, persecución y cortocircuito'
    }
  };

  const heroImg = document.getElementById('heroModelImg');
  const heroCap = document.getElementById('heroModelCaption');
  document.querySelectorAll('.holo-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.holo-tab').forEach((b) => b.classList.remove('active'));
      tab.classList.add('active');
      const info = modelData[tab.dataset.model];
      if (info && heroImg && heroCap) {
        heroImg.src = info.src;
        heroCap.innerHTML = `<strong>${info.title}</strong><span>${info.desc}</span>`;
      }
    });
  });

  // 3. Control de reproducción y capítulos del Tráiler Oficial
  const trailerVideo = document.getElementById('trailerVideo');
  const videoBigPlay = document.getElementById('videoBigPlay');

  if (trailerVideo && videoBigPlay) {
    const syncOverlay = () => {
      const playing = !trailerVideo.paused && !trailerVideo.ended;
      videoBigPlay.classList.toggle('is-hidden', playing);
    };

    videoBigPlay.addEventListener('click', () => {
      const p = trailerVideo.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          trailerVideo.muted = true;
          trailerVideo.play();
        });
      }
    });

    trailerVideo.addEventListener('play', syncOverlay);
    trailerVideo.addEventListener('playing', syncOverlay);
    trailerVideo.addEventListener('pause', syncOverlay);
    trailerVideo.addEventListener('ended', syncOverlay);
  }

  document.querySelectorAll('[data-seek]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!trailerVideo) return;
      trailerVideo.currentTime = Number(btn.dataset.seek) || 0;
      trailerVideo.play();
    });
  });

  // 4. Dossier interactivo de los 6 Pisos de NÉMESIS
  const floors = [
    {
      img: 'media/shots/floor1.jpg',
      badge: 'CUOTA: 1 NÚCLEO DE ENERGÍA',
      theme: 'ILUMINACIÓN ÁMBAR INDUSTRIAL',
      title: 'Piso 1 — Almacén Industrial de Suministros',
      desc: 'Planta en "L" con estanterías de carga pesada, una estación de servidores para camuflaje en el corredor central y una Cámara de Carga Blindada en el sector Noreste accionada por botón exterior.',
      specs: [
        '<strong>Componente 3D:</strong> 1× Núcleo de Energía (reactor cilíndrico con anillos de contención).',
        '<strong>Defensas IA:</strong> 1 Bot Guardia Corrupto en ruta perimetral.',
        '<strong>Desbloqueo:</strong> Activa el ascensor Noroeste hacia el Piso 2.'
      ]
    },
    {
      img: 'media/shots/floor2.jpg',
      badge: 'CUOTA: 2 SENSORES ÓPTICOS',
      theme: 'ILUMINACIÓN AZUL CIAN CORPORATIVA',
      title: 'Piso 2 — Centro de Monitoreo y Oficinas',
      desc: 'Área táctica de cubículos rodeables en 360°, sala central de servidores y 2 oficinas cerradas. El panel que desbloquea la Oficina Este se ubica estratégicamente en la sala central.',
      specs: [
        '<strong>Componentes 3D:</strong> 2× Sensores Ópticos (módulos multi-lente con peine de circuitos).',
        '<strong>Defensas IA:</strong> 2 Bots Guardias Corruptos + 1 Cámara de Seguridad oscilante.',
        '<strong>Desbloqueo:</strong> Activa el ascensor Centro-Norte hacia el Piso 3.'
      ]
    },
    {
      img: 'media/shots/floor3.jpg',
      badge: 'CUOTA: 3 MICROCHIPS CUÁNTICOS',
      theme: 'ILUMINACIÓN VERDE ESMERALDA NEÓN',
      title: 'Piso 3 — Laboratorio de Circuitos y Pruebas',
      desc: 'Laberinto científico de 3 cámaras conectadas en serie (Laboratorio A, Cámara Limpia B y Bóveda C) donde los botones internos abren el acceso al siguiente cuarto.',
      specs: [
        '<strong>Componentes 3D:</strong> 3× Microchips Cuánticos (placas PCB multicapa con 24 pines metálicos).',
        '<strong>Defensas IA:</strong> 2 Bots Guardias + 1 Cámara + 2 Barreras Láser (3s ON / 2s OFF).',
        '<strong>Desbloqueo:</strong> Activa el ascensor Este hacia el Piso 4.'
      ]
    },
    {
      img: 'media/shots/floor4.jpg',
      badge: 'CUOTA: 4 SERVOMOTORES PESADOS',
      theme: 'ILUMINACIÓN NARANJA INDUSTRIAL',
      title: 'Piso 4 — Taller de Ensamblaje Pesado',
      desc: 'Planta en cruz con 4 salas de montaje en las esquinas separadas por corredores industriales custodiados por barreras láser desfasadas y estaciones de camuflaje centrales.',
      specs: [
        '<strong>Componentes 3D:</strong> 4× Servomotores Pesados (pistones hidráulicos y doble engranaje dentado).',
        '<strong>Defensas IA:</strong> 3 Bots Guardias Corruptos + 2 Cámaras + 3 Barreras Láser.',
        '<strong>Desbloqueo:</strong> Activa el ascensor Norte hacia la Bóveda de NÉMESIS.'
      ]
    },
    {
      img: 'media/shots/floor5.jpg',
      badge: 'CUOTA: 5 PROCESADORES CENTRALES',
      theme: 'ILUMINACIÓN ROJO CARMESÍ DE ALTA SEGURIDAD',
      title: 'Piso 5 — Bóveda Central de NÉMESIS',
      desc: 'Nivel de máxima dificultad con 4 bóvedas perimetrales más el Sanctum Central de NÉMESIS, protegido por fuego cruzado de sensores ópticos y barreras láser.',
      specs: [
        '<strong>Componentes 3D:</strong> 5× Procesadores Centrales (unidades CPU blindadas con disipador térmico).',
        '<strong>Defensas IA:</strong> 4 Bots Guardias + 2 Cámaras de vigilancia + 4 Barreras Láser.',
        '<strong>Desbloqueo:</strong> Completa las 15/15 piezas y habilita el acceso al Helipuerto.'
      ]
    },
    {
      img: 'media/shots/floor6.jpg',
      badge: 'EXTRACCIÓN: RESISTIR 10 SEGUNDOS',
      theme: 'ILUMINACIÓN AZUL NOCTURNO EXTERIOR',
      title: 'Piso 6 — Helipuerto Exterior (Extracción Final)',
      desc: 'Azotea abierta con pista "H" iluminada, coberturas tácticas y la Baliza Central de Extracción. Al activarla con las 15 piezas, desciende el Helicóptero Aliado en tiempo real.',
      specs: [
        '<strong>Objetivo Final:</strong> Activar la Baliza [E] y sobrevivir 10 segundos frente a la patrulla élite.',
        '<strong>Defensas IA:</strong> 2 Bots Guardias de Élite patrullando la pista de aterrizaje.',
        '<strong>Resultado:</strong> Abordaje del helicóptero y pantalla "¡Amenaza Neutralizada!".'
      ]
    }
  ];

  const floorImg = document.getElementById('floorImg');
  const floorBadge = document.getElementById('floorBadge');
  const floorThemeTag = document.getElementById('floorThemeTag');
  const floorTitle = document.getElementById('floorTitle');
  const floorDesc = document.getElementById('floorDesc');
  const floorSpecs = document.getElementById('floorSpecs');

  document.querySelectorAll('.floor-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.floor-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = floors[Number(btn.dataset.floor)];
      if (!f) return;
      floorImg.src = f.img;
      floorBadge.textContent = f.badge;
      floorThemeTag.textContent = f.theme;
      floorTitle.textContent = f.title;
      floorDesc.textContent = f.desc;
      floorSpecs.innerHTML = f.specs.map((s) => `<li>${s}</li>`).join('');
    });
  });

  // 5. Lightbox de Galería
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const full = item.dataset.full;
      if (!full || !lightbox || !lightboxImg) return;
      lightboxImg.src = full;
      lightbox.hidden = false;
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === lightboxClose) {
        lightbox.hidden = true;
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.hidden) lightbox.hidden = true;
    });
  }

  // 6. Animación suave de aparición al hacer scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // 7. Red de partículas ciberpunk ligera en Canvas
  const bg = document.getElementById('bgCanvas');
  if (bg && bg.getContext) {
    const ctx = bg.getContext('2d');
    let w = (bg.width = window.innerWidth);
    let h = (bg.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = bg.width = window.innerWidth;
      h = bg.height = window.innerHeight;
    });

    const pts = Array.from({ length: 38 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.7
    }));

    function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(34, 224, 255, 0.55)';
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }
})();
