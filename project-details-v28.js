/* Shared project detail overlay for Cockpit and Classic views.
   Sources: user portfolio PDF, publication summaries, provided project descriptions and itch.io listing.
   Add project screenshots at the paths in each project's `images` array. */
(() => {
  'use strict';
  window.PORTFOLIO_PROJECT_DETAILS_VERSION = '2.8-makeup-fix';
  const projects = {
    'facial-material-studio': {
      kicker: 'INTERACTIVE APPLICATION · COMPUTER VISION · 2026',
      title: 'Facial Material Studio — Real-Time AR Makeup',
      sub: 'Lightweight, lighting-aware facial material authoring in the browser.',
      chips: ['MediaPipe', 'UV Mapping', 'Canvas 2D', 'JavaScript', 'Lighting-Aware'],
      stats: [
        ['Year', '2026'],
        ['Web build', 'V0.9.2'],
        ['Web benchmark', '19.1 FPS (local test)'],
        ['Material layers', 'Up to 16']
      ],
      sections: [
        { heading: 'Overview', text: 'Facial Material Studio is a camera-driven virtual makeup and creative face-painting application. A lightweight browser implementation tracks facial landmarks, deforms a canonical face mesh, and lets users paint cosmetic textures on either a UV canvas or directly on the live face. The browser version runs as a static site without a rendering server.' },
        { heading: 'Bidirectional UV editing', text: 'MediaPipe facial landmarks drive a 468-vertex canonical mesh. A custom, depth-tested CPU rasterizer interpolates UV coordinates and normals; screen-space picking maps brush strokes back to a shared 512 × 512 UV texture. Editing supports semantic masks for facial regions, erasing, undo/redo, and up to 16 non-destructive material layers.' },
        { heading: 'Lighting-aware makeup', text: 'Rather than applying flat color overlays, the renderer estimates relative facial luminance from the camera image, preserving broad shadows and local details. Interpolated surface normals and adjustable roughness, metallic and specular channels provide a simplified material response. The effect is designed for artistic control, not physically accurate cosmetic simulation.' },
        { heading: 'Performance and deployment', text: 'The Python implementation reached a measured 30 FPS in a synchronous local test. The five-layer Web V0.9 test measured 19.1 FPS, with 14.60 ms for tracking and 11.57 ms for rendering plus Canvas work, under a different workload. These are developer-side measurements, not cross-device guarantees. All camera-frame processing occurs locally in the browser, although tracking models and SDK files may be fetched from external sources.' }
      ],
      images: [
        { src: 'assets/project-details/makeup-demo.gif', name: 'Live makeup demonstration (538 × 246 GIF)', caption: 'Animated demonstration of live face painting and UV-to-face rendering.', kind: 'gif' },
        { src: 'assets/project-details/makeup-web-preview.jpg', name: 'Web app interface preview', caption: 'Browser interface showing the UV editor, face preview and material controls.' },
        { src: 'assets/project-details/makeup-architecture.jpg', name: 'Rendering and UV pipeline', caption: 'Tracking → dynamic face mesh → UV sampling, depth testing, lighting-aware material shading and live compositing.' }
      ],
      links: [
        { href: 'https://lidusnorlax.github.io/Realtime-AR-makeup/', text: 'Launch Live Demo', icon: 'external' },
        { href: 'https://github.com/LIDuSnorlax/Realtime-AR-makeup', text: 'View on GitHub', icon: 'github' }
      ]
    },
    rendering: {
      kicker: 'RESEARCH · NEURAL RENDERING · MOBILE GRAPHICS',
      title: 'Neural Rendering Framework for Mobile Games',
      sub: 'Neural textures + high-dimensional light probes for mobile-friendly game-engine shading.',
      chips: ['PyTorch', 'GI', 'COLMAP', 'NeRF'],
      stats: [
        ['Project role', 'Research lead'],
        ['Design target', '≥ 60 FPS'],
        ['Image-quality target', 'PSNR ≥ 30 dB'],
        ['Status', 'Prototype validated · benchmarking ongoing']
      ],
      sections: [
        { heading: 'The challenge', text: 'High-quality global illumination and view-dependent material effects are costly on mobile devices with limited compute, power and memory bandwidth. The goal is to preserve a conventional mesh-and-rasterisation rendering pipeline while making richer learned lighting and appearance practical for mobile games.' },
        { heading: 'Architecture', text: 'The proposed framework keeps triangle meshes and the rasteriser intact, replacing part of the shading stage with compact learned representations. A UV-mapped neural texture supplies a material embedding, while neighbouring world-space spherical-harmonic light probes supply a spatially interpolated illumination embedding. A lightweight shading MLP combines both embeddings with view direction to predict fragment colour.' },
        { heading: 'Reconstruction & training', text: 'COLMAP provides the structure-from-motion front end, recovering camera poses and sparse geometry; multi-view stereo supplies a depth prior. Training jointly optimises neural textures and the luminance/shading network against reference frames using a combination of L1 photometric and LPIPS perceptual losses. Trained data and network weights are prepared for mobile-runtime deployment.' },
        { heading: 'Evaluation & current status', text: 'The proposed architecture has been implemented and validated on a game-engine scene. Full benchmarking remains in progress. The evaluation plan covers PSNR, SSIM and LPIPS; average and 1% low FPS on a flagship Mobile Phone; model loading and peak memory; GPU/NPU power consumption; and a 20-person perceptual-quality study. Targets such as ≥60 FPS and ≥30 dB PSNR are targets, not reported final benchmark results.' }
      ],
      images: [
        { src: 'assets/project-details/rendering-architecture.jpg', name: 'Architecture diagram', caption: 'Proposed system: neural texture, interpolated light-probe features and a lightweight shading network.' },
        { src: 'assets/project-details/rendering-result.jpg', name: 'Rendering demonstration', caption: 'Representative game-engine scene and mobile rendering output.' }
      ]
    },

    road: {
      kicker: 'CONFERENCE PAPER · IWAIT / SPIE · 2022',
      title: 'Robust Lane Detection through Automatic Trajectory Analysis with Deep Learning and Big Data Environment',
      chips: ['Deep Learning', 'Trajectory Analysis', 'Lane Detection'],
      abstract: 'This study presents a multi-lane detection approach for traffic-camera scenes that combines deep-learning-based object detection with large-scale vehicle trajectory analysis. Vehicle trajectories are first extracted from road footage. The method then identifies stop lines and estimates the number of lanes, groups trajectories by lane, and fits lane geometry from the grouped paths. Experiments demonstrate effective lane identification in complex road scenes, with applications to intelligent transportation systems.',
      images: [{ src: 'assets/project-details/road-lane-detection.jpg', name: 'Road lane detection result', caption: 'Traffic-camera lane detection and trajectory-analysis results.' }],
      links: [{ href: 'https://doi.org/10.1117/12.2626131', text: 'Read publication', icon: 'paper' }]
    },
    bim: {
      kicker: 'JOURNAL ARTICLE · AUTOMATION IN CONSTRUCTION · 2025',
      title: 'BIM-Based Construction Site Layout Planning',
      chips: ['BIM', 'Deep Learning', 'Site Layout Planning'],
      abstract: 'This research proposes an automated, data-driven approach to lifting-centred construction site layout planning that combines building information modelling (BIM) and AI. It addresses temporary-facility placement and tower-crane-related constraints through three linked stages: extracting site information from BIM, predicting candidate layouts with data-driven decision engines, and evaluating those layouts in BIM-based simulation. In a real-world case study, more than 92% of generated layouts outperformed the genetic-algorithm baseline, processing time fell to 7.93% of that baseline, and functional costs were reduced by 11.60%.',
      images: [{ src: 'assets/project-details/bim-layout-planning.jpg', name: 'BIM layout planning figure', caption: 'BIM-based construction site layout planning framework or generated layout comparison.' }],
      links: [{ href: 'https://doi.org/10.1016/j.autcon.2025.106467', text: 'Read publication', icon: 'paper' }]
    },
    gesture: {
      kicker: 'CONFERENCE PAPER · ICCEPM · 2024',
      title: 'Spatial Gesture Interpretation for Machinery',
      chips: ['60 GHz Radar', '3D Gesture', 'Machinery'],
      abstract: 'The study investigates direct communication between construction machinery operators and signalers through a spatial gesture interpretation system. Using portable 60 GHz millimetre-wave radar, the proposed framework captures three-dimensional hand-motion trajectories to support spatial localisation instructions, with crane operations as the example application. It addresses limitations of existing site communication processes and introduces a trajectory-based gesture modelling approach. Comparative evaluation against conventional communication methods was identified as future work.',
      images: [{ src: 'assets/project-details/gesture-radar.jpg', name: 'Radar gesture interpretation figure', caption: 'Millimetre-wave radar gesture capture and 3D trajectory interpreter framework.' }],
      links: [{ href: 'https://doi.org/10.6106/ICCEPM.2024.0629', text: 'Read publication', icon: 'paper' }]
    },
    'lidar-simulation': {
      kicker: 'VR SIMULATION · UNITY · 2024',
      title: 'LiDAR Virtual Simulation Tutorials',
      sub: 'Interactive VR-based construction and LiDAR training simulations.',
      chips: ['Unity', 'VR', 'LiDAR', 'C#'],
      stats: [
        ['Institution', 'The Hong Kong Polytechnic University'],
        ['Collaboration', 'School of Architecture'],
        ['Platform', 'Unity']
      ],
      sections: [
        { heading: 'Overview', text: 'I collaborated with the School of Architecture at The Hong Kong Polytechnic University to build several VR-based simulation systems, including a tower-crane operation simulator and a LiDAR scanning simulation, both developed in Unity.' },
        { heading: 'Engineering contribution', text: 'I implemented the underlying rendering logic, point-cloud visualization, and performance optimization to support interactive real-time rendering in virtual environments. The LiDAR simulation reproduces the scanning process and supports exporting captured point-cloud data as PCD files.' }
      ],
      images: [
        { src: 'assets/project-details/lidar-simulation.jpg', name: 'Unity LiDAR simulation', caption: 'Illustrative screenshot of the Unity LiDAR scanning simulator and its point-cloud visualization.' }
      ],
      links: [{ href: 'https://github.com/LIDuSnorlax/lidar-simulation-Unity', text: 'View on GitHub', icon: 'github' }]
    },
    tape: {
      kicker: 'GAME · GMTK GAME JAM · 2025',
      title: 'Tape Loop Shadow',
      sub: 'A time-loop puzzle platformer featuring a curious robot who can replay their own movements.',
      chips: ['Unity', 'Puzzle Platformer', 'Game Jam'],
      stats: [
        ['Event', 'GMTK Game Jam 2025'],
        ['Platform', 'Windows'],
        ['Status', 'Playable prototype']
      ],
      sections: [
        { heading: 'Game overview', text: 'Tape Loop Shadow is a lighthearted puzzle-platformer set in a fragmented world of magnetic tapes and forgotten memories. Players guide Tape, a small robot, through challenging environments filled with traps, moving platforms and interconnected puzzles.' },
        { heading: 'Core mechanic', text: 'Tape can record a sequence of movements and then replay it as an independent shadow. The player cooperates with past versions of the robot to solve puzzles, cross obstacles and activate mechanisms where timing is everything.' },
        { heading: 'Exploration', text: 'Collect cassette tapes across unusual environments, from molten fortresses to neon-lit ruins and floating temples. New tapes unlock additional mechanics and gradually reveal more of the game world.' }
      ],
      images: [
        { src: 'assets/project-details/tape-loop-cover.jpg', name: 'Tape Loop Shadow cover', caption: 'Game cover artwork for Tape Loop Shadow.' },
        { src: 'assets/project-details/tape-loop-gameplay.jpg', name: 'Tape Loop Shadow screenshot', caption: 'Gameplay screenshot showing the record, rewind and replay puzzle mechanic.' }
      ],
      links: [{ href: 'https://watali.itch.io/tape-loop-shadow', text: 'Play on itch.io', icon: 'external' }]
    },
    lidar: {
      kicker: 'INDEPENDENT PROJECT · 2026 · POINT CLOUDS',
      title: '3D Point Cloud Processing Pipeline',
      sub: 'From raw construction-site LiDAR scans to a cleaned, registered and explorable 3D reconstruction.',
      chips: ['Open3D', 'FPFH', 'Submap ICP'],
      stats: [
        ['Project role', 'Sole implementer'],
        ['Development', '72 hours'],
        ['Voxel resolution', '5 cm'],
        ['Memory footprint', '≈ 70% reduction']
      ],
      sections: [
        { heading: 'The challenge', text: 'Raw construction-site LiDAR scans contain boundary noise, non-uniform density and overlapping scans in incompatible coordinate systems. The aim was to build a complete pipeline that cleans each scan, aligns multiple acquisitions and makes their geometry easy to inspect.' },
        { heading: 'Pre-processing', text: 'Statistical outlier removal uses 20 nearest neighbours and a 2.0 standard-deviation threshold to suppress isolated measurements. Voxel-grid downsampling at 5 cm resolution then reduces memory usage by approximately 70% while retaining structural edges.' },
        { heading: 'Multi-scan registration', text: 'FPFH descriptors and Fast Global Registration (FGR) provide the coarse initial rigid transformation. Point-to-plane Iterative Closest Point (ICP) subsequently refines the alignment. Pairwise SE(3) transformations are composed into a common world coordinate frame. Local PCA estimates surface normals, followed by an orientation-consistency step.' },
        { heading: 'Validation & interactive viewer', text: 'Registration quality is evaluated with nearest-neighbour RMSE and Chamfer distance against a designated reference scan. As no ground-truth transform is available, these metrics describe relative scan consistency rather than absolute reconstruction accuracy. Scan pairs with RMSE above 3 cm are flagged for re-initialisation. The result can be explored in Open3D and a Unity-based viewer with pan, zoom and slice controls.' }
      ],
      images: [
        { src: 'assets/project-details/lidar-before-after.jpg', name: 'Before / after processing', caption: 'Comparison of a raw point cloud with visible error and noise versus the corrected result after outlier removal, downsampling and registration.' },
        { src: 'assets/project-details/lidar-viewer.jpg', name: '3D viewer screenshot', caption: 'Registered site geometry or a screenshot from the interactive point-cloud viewer.' }
      ],
      links: [{ href: 'https://github.com/LIDuSnorlax/LiDAR-Indoor-Mapping', text: 'View on GitHub', icon: 'github' }]
    }
  };

  const encode = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const modal = document.createElement('div');
  modal.className = 'project-detail-overlay';
  modal.hidden = true;
  modal.innerHTML = `<div class="project-detail-backdrop" data-close-project></div>
    <section class="project-detail-panel" role="dialog" aria-modal="true" aria-labelledby="project-detail-heading" tabindex="-1">
      <header class="project-detail-topbar"><span>◈ PROJECT FILE / DETAILS</span>
        <button class="project-detail-close" type="button" data-close-project aria-label="Close project details">✕ <span>CLOSE</span></button></header>
      <div class="project-detail-scroll" id="project-detail-body"></div>
    </section>`;
  document.body.appendChild(modal);
  const panel = modal.querySelector('.project-detail-panel');
  const content = modal.querySelector('#project-detail-body');
  let restoreFocus = null;
  let priorOverflow = '';

  function renderImage(im, index) {
    // A placeholder remains visible until the user supplies the image file.
    return `<figure class="project-detail-figure">
      <div class="project-detail-image-slot${im.kind === 'gif' ? ' project-detail-gif-slot' : ''}"><div class="project-detail-image-placeholder">
        <span>IMAGE SLOT ${String(index + 1).padStart(2, '0')}</span><strong>${encode(im.name)}</strong>
        <code>${encode(im.src)}</code></div>
        <img data-src="${encode(im.src)}" alt="${encode(im.name)}" loading="lazy" /></div>
      <figcaption>${encode(im.caption)}</figcaption></figure>`;
  }
  function openProject(id) {
    const p = projects[id];
    if (!p) return;
    restoreFocus = document.activeElement;
    const imageBlocks = p.images.map(renderImage);
    const isAbstract = typeof p.abstract === 'string';
    content.innerHTML = `
      <div class="project-detail-kicker">${encode(p.kicker)}</div>
      <h2 id="project-detail-heading">${encode(p.title)}</h2>
      ${p.sub ? `<p class="project-detail-subtitle">${encode(p.sub)}</p>` : ''}
      ${isAbstract ? '' : `<div class="project-detail-tags">${p.chips.map(c=>`<span>${encode(c)}</span>`).join('')}</div>`}
      ${isAbstract ? '' : `<div class="project-detail-stats">${p.stats.map(([k,v])=>`<div><span>${encode(k)}</span><strong>${encode(v)}</strong></div>`).join('')}</div>`}
      <div class="project-detail-story">
        ${isAbstract ? `${imageBlocks[0]}<section><h3>Abstract · Summary</h3><p>${encode(p.abstract)}</p></section>` : `
          <section><h3>${encode(p.sections[0].heading)}</h3><p>${encode(p.sections[0].text)}</p></section>
          ${imageBlocks[0]}
          ${p.sections.slice(1, 3).map(s=>`<section><h3>${encode(s.heading)}</h3><p>${encode(s.text)}</p></section>`).join('')}
          ${imageBlocks.slice(1).join('')}
          ${p.sections.slice(3).map(s=>`<section><h3>${encode(s.heading)}</h3><p>${encode(s.text)}</p></section>`).join('')}`}
      </div>
      ${p.links ? `<div class="project-detail-links">${p.links.map(l=>`<a href="${encode(l.href)}" target="_blank" rel="noopener noreferrer">${l.icon==='github' ? '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.74 2.42 3.3 1.74.1-.73.4-1.23.72-1.51-2.5-.29-5.13-1.25-5.13-5.58 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .95-.31 3.08 1.16a10.7 10.7 0 0 1 5.62 0c2.14-1.47 3.08-1.16 3.08-1.16.62 1.56.23 2.71.11 3 .73.79 1.17 1.8 1.17 3.04 0 4.34-2.64 5.28-5.15 5.57.41.35.77 1.03.77 2.08v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"/></svg>' : '<span aria-hidden="true">↗</span>'}<span>${encode(l.text)}</span></a>`).join('')}</div>` : ''}
      <div class="project-detail-foot">END OF FILE <span>◈</span> <button type="button" data-close-project>← RETURN TO PORTFOLIO</button></div>`;
    modal.hidden = false;
    priorOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    content.scrollTop = 0;
    panel.focus({ preventScroll:true });
    content.querySelectorAll('img[data-src]').forEach(img => {
      const probe = new Image();
      probe.onload = () => { img.src = img.dataset.src; img.classList.add('loaded'); };
      probe.src = img.dataset.src;
    });
  }
  function closeProject() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = priorOverflow;
    content.innerHTML = '';
    if (restoreFocus && restoreFocus.isConnected) restoreFocus.focus({ preventScroll:true });
  }
  document.addEventListener('click', event => {
    const close = event.target.closest('[data-close-project]');
    if (close && !modal.hidden) { closeProject(); return; }
    const tile = event.target.closest('[data-project-detail]');
    if (!tile) return;
    if (!projects[tile.dataset.projectDetail]) {
      console.warn('[Portfolio] No detail registered for:', tile.dataset.projectDetail);
      return;
    }
    // Preserve the independent external GitHub/publication anchors in the project cards.
    if (event.target.closest('a')) return;
    event.preventDefault();
    openProject(tile.dataset.projectDetail);
  });
  document.addEventListener('keydown', event => {
    if (!modal.hidden) {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closeProject(); }
      else if (event.key === 'Tab') {
        const elements = [...modal.querySelectorAll('button:not([disabled]),a[href]')].filter(el=>el.getClientRects().length);
        if (!elements.length) return;
        const first = elements[0], last = elements[elements.length - 1];
        if (event.shiftKey && (document.activeElement===first || document.activeElement===panel)) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && (document.activeElement===last || document.activeElement===panel)) { event.preventDefault(); first.focus(); }
      }
      return;
    }
    const tile = event.target.closest?.('[data-project-detail]');
    if (tile && (event.key === 'Enter' || event.key === ' ') && !event.target.closest('a,button')) {
      event.preventDefault(); openProject(tile.dataset.projectDetail);
    }
  }, true);
})();
