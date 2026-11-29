import * as THREE from '../vendor/three.module.js';
import { World } from './world.js';

const canvas = document.querySelector('#world');
const startEl = document.querySelector('#start');
const promptEl = document.querySelector('#prompt');
const noticeEl = document.querySelector('#notice');
const graphicsError = document.querySelector('#graphicsError');
const graphicsErrorText = document.querySelector('#graphicsErrorText');

let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: 'high-performance',
    failIfMajorPerformanceCaveat: false,
  });
} catch (error) {
  startEl.classList.add('hidden');
  graphicsErrorText.textContent = 'Questo browser o dispositivo non offre WebGL 2. Apri l’esperienza con un browser moderno aggiornato.';
  graphicsError.classList.remove('hidden');
}
document.querySelector('#reloadBtn').addEventListener('click', () => location.reload());

if (renderer) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 190);
  const world = new World(scene);

  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';

  const resize = () => {
    camera.aspect = innerWidth / Math.max(1, innerHeight);
    camera.updateProjectionMatrix();
    // La matrice visiva ha mostrato che 435×244 su desktop cancellava dettagli di facciata.
    // Mantieni i pixel netti, ma conserva abbastanza campioni per cornici, giunti e targa.
    const scale = innerWidth < 480 ? 0.72 : innerWidth < 900 ? 0.65 : 0.55;
    const width = Math.min(720, Math.max(320, Math.floor(innerWidth * scale)));
    const height = Math.min(480, Math.max(220, Math.floor(innerHeight * scale)));
    renderer.setSize(width, height, false);
  };
  resize();

  let player = new THREE.Vector3(0, 1.65, -19.5);
  let yaw = Math.PI;
  let pitch = 0;
  let started = false;
  let locked = false;
  let near = null;
  let level = 0;
  let move = { forward: 0, right: 0 };
  let noticeTimer = 0;
  let contextLost = false;

  const setNotice = (message) => {
    noticeEl.textContent = message;
    noticeEl.style.display = 'block';
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { noticeEl.style.display = 'none'; }, 3000);
  };

  const setObjective = () => {
    const floorName = level === 0
      ? 'ESTERNO'
      : level === 1
        ? 'PIANO TERRA · ATRIO / CORRIDOIO'
        : 'PIANO SUPERIORE · AULE';
    document.querySelector('#floor').textContent = floorName;
    document.querySelector('#objective').textContent = level === 0
      ? 'RAGGIUNGI L’INGRESSO'
      : level === 1
        ? 'ESPLORA · TROVA LA SCALA'
        : 'ESPLORA IL PIANO · RIENTRA IN SCALA';
  };

  const start = () => {
    started = true;
    startEl.classList.add('hidden');
    setNotice('Benvenuto! Avvicinati al portone e premi E.');
  };
  document.querySelector('#startBtn').addEventListener('click', start);
  document.querySelector('#mapBtn').addEventListener('click', () => {
    document.querySelector('#info').classList.remove('hidden');
  });
  document.querySelector('#closeInfo').addEventListener('click', () => {
    document.querySelector('#info').classList.add('hidden');
  });

  document.addEventListener('pointerlockchange', () => {
    locked = document.pointerLockElement === canvas;
  });
  document.addEventListener('mousemove', (event) => {
    if (!locked) return;
    yaw -= event.movementX * 0.0025;
    pitch = Math.max(-0.72, Math.min(0.72, pitch - event.movementY * 0.002));
  });

  const keys = new Set();
  document.addEventListener('keydown', (event) => {
    keys.add(event.code);
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(event.code)) event.preventDefault();
    if (!event.repeat && event.code === 'KeyE') interact();
    if (!event.repeat && event.code === 'KeyR') reset();
  });
  document.addEventListener('keyup', (event) => keys.delete(event.code));
  window.addEventListener('blur', () => {
    keys.clear();
    Object.keys(touchState).forEach((key) => { touchState[key] = false; });
  });

  const reset = () => {
    player.set(0, 1.65, -19.5);
    level = 0;
    yaw = Math.PI;
    pitch = 0;
    for (const item of world.interact) {
      if (item.type === 'door') item.open = false;
    }
    setObjective();
    setNotice('Sei tornato all’inizio del percorso.');
  };

  const interact = (target = near) => {
    if (!started) return;
    if (!target) {
      setNotice('Avvicinati a una porta o a un punto di interesse.');
      return;
    }
    if (target.type === 'stairs') {
      setNotice('La scala è percorribile: cammina lungo i gradini per raggiungere l’altro piano.');
      return;
    }
    if (target.type === 'door' && target.target === 'enter') {
      if (level === 2) {
        setNotice('Per uscire, torna prima al piano terra.');
      } else if (!target.open) {
        target.open = true;
        setNotice('Portone aperto. Attraversa il varco per entrare o uscire.');
      } else {
        setNotice(level === 0 ? 'Portone aperto · cammina attraverso la soglia.' : 'Portone aperto · torna all’esterno attraversando la soglia.');
      }
      return;
    }
    if (target.type === 'door') {
      target.open = !target.open;
      setNotice(target.open ? 'La porta si apre. Entra nell’aula.' : 'La porta si chiude.');
    }
  };

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const pickDoor = (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const roots = world.interact.filter((item) => item.object).map((item) => item.object);
    const hit = raycaster.intersectObjects(roots, true)[0];
    if (!hit) return null;
    const target = world.interact.find((item) => item.object && item.object.getObjectById(hit.object.id));
    if (!target || Math.hypot(player.x - target.x, player.z - target.z) > 6.5) return null;
    return target;
  };

  let dragStart = null;
  let dragMoved = false;
  let suppressNextClick = false;
  canvas.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' && started) {
      dragStart = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY };
      dragMoved = false;
    }
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragStart || event.pointerType === 'mouse') return;
    const totalX = event.clientX - dragStart.x;
    const totalY = event.clientY - dragStart.y;
    if (Math.hypot(totalX, totalY) > 7) dragMoved = true;
    yaw -= (event.clientX - dragStart.lastX) * 0.006;
    pitch = Math.max(-0.72, Math.min(0.72, pitch - (event.clientY - dragStart.lastY) * 0.006));
    dragStart.lastX = event.clientX;
    dragStart.lastY = event.clientY;
  });
  const endDrag = () => {
    if (dragMoved) {
      suppressNextClick = true;
      setTimeout(() => { suppressNextClick = false; }, 250);
    }
    dragStart = null;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  canvas.addEventListener('click', (event) => {
    if (!started) return;
    if (suppressNextClick) {
      suppressNextClick = false;
      return;
    }
    const target = pickDoor(event) || near;
    if (target) {
      interact(target);
      return;
    }
    if (!locked) canvas.requestPointerLock?.();
  });

  // WebGL può essere disattivato o perdere il contesto mentre la pagina è aperta.
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    contextLost = true;
    graphicsErrorText.textContent = 'La grafica 3D è stata sospesa. Ricarica la pagina per riprendere l’esplorazione.';
    graphicsError.classList.remove('hidden');
  });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    graphicsError.classList.add('hidden');
    setNotice('Grafica ripristinata. Puoi continuare.');
  });

  const canMove = (x, z) => {
    if (level === 0) {
      if (!(x > -24 && x < 24 && z > -22 && z < 17)) return false;
      const insideFootprint = Math.abs(x) < 14.4 && z > -8.35 && z < 10.25;
      const entryOpen = world.interact.some((item) => item.type === 'door' && item.target === 'enter' && item.open);
      // L'unico varco percorribile nel guscio esterno è il portone centrale, se aperto.
      if (insideFootprint) return entryOpen && Math.abs(x) < 1.35 && z > -8.6 && z < -6.35;
      return true;
    }
    if (level === 1 || level === 2) {
      if (x < -11.9 || x > 11.9 || z > 9.7) return false;
      const vestibule = Math.abs(x) < 1.35 && z > -8.6 && z < -6.35;
      const entryOpen = world.interact.some((item) => item.type === 'door' && item.target === 'enter' && item.open);
      if (z < -6.45 && (!vestibule || !entryOpen)) return false;
      // Il piano della corte interna è lasciato aperto nel modello: impedisci di camminare sul vuoto.
      if (level === 2 && x > -1.5 && x < 1.8 && z > -4.55 && z < 8.25) return false;
      const radius = 0.24;
      for (const collider of world.colliders) {
        if (collider.level !== undefined && collider.level !== level - 1) continue;
        if (Math.abs(x - collider.x) < collider.w / 2 + radius && Math.abs(z - collider.z) < collider.d / 2 + radius) return false;
      }
      // Varco centrale sulla parete frontale dell'atrio.
      if (z < -6.35 && Math.abs(x) > 1.3) return false;
      // Pareti divisorie delle aule: il varco si libera solo con la porta aperta.
      for (const side of [-1, 1]) {
        const wallX = side * 4.7;
        if (Math.abs(x - wallX) < 0.28) {
          const inDoor = [-4.6, 0.2, 5].some((doorZ) => Math.abs(z - doorZ) < 0.75);
          if (!inDoor) return false;
          const door = world.interact.find((item) => item.type === 'door' && Math.abs(item.x - wallX) < 0.01 && Math.abs(item.z - z) < 1);
          if (door && !door.open) return false;
        }
      }
      return true;
    }
    return true;
  };

  const controls = (dt) => {
    let forward = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
    let right = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
    forward += move.forward;
    right += move.right;
    const length = Math.hypot(forward, right) || 1;
    forward /= length;
    right /= length;

    const speed = 5.2 * dt;
    const dx = (-Math.sin(yaw) * forward + Math.cos(yaw) * right) * speed;
    const dz = (-Math.cos(yaw) * forward - Math.sin(yaw) * right) * speed;
    const nextX = player.x + dx;
    const nextZ = player.z + dz;
    if (canMove(nextX, player.z)) player.x = nextX;
    if (canMove(player.x, nextZ)) player.z = nextZ;

    // Cambio di zona alla soglia attraversata a piedi: nessun teletrasporto sull'ingresso.
    if (level === 0 && Math.abs(player.x) < 1.3 && player.z > -7.25 && world.interact.some((item) => item.target === 'enter' && item.open)) {
      level = 1;
      setObjective();
      setNotice('Ingresso principale · sei nell’atrio.');
    } else if (level === 1 && Math.abs(player.x) < 1.3 && player.z < -8.05 && world.interact.some((item) => item.target === 'enter' && item.open)) {
      level = 0;
      setObjective();
      setNotice('Sei di nuovo all’esterno.');
    }

    if (level === 1 && player.x > 1.45 && player.x < 5.15 && player.z > -4.2 && player.z < 4.2) {
      player.y = 1.65 + 4.2 * Math.max(0, Math.min(1, (player.z + 3.7) / 7.2));
      if (player.z > 3.45) {
        level = 2;
        player.y = 5.85;
        setObjective();
        setNotice('Primo piano · pianerottolo raggiunto.');
      }
    } else if (level === 2 && player.x > 1.45 && player.x < 5.15 && player.z > -4.2 && player.z < 4.2) {
      player.y = 1.65 + 4.2 * Math.max(0, Math.min(1, (player.z + 3.7) / 7.2));
      if (player.z < -3.1) {
        level = 1;
        player.y = 1.65;
        setObjective();
        setNotice('Piano terra · sei rientrato nell’atrio.');
      }
    } else {
      player.y = level === 2 ? 5.85 : 1.65;
    }
  };

  const touchState = {};
  document.querySelectorAll('[data-move]').forEach((button) => {
    const direction = button.dataset.move;
    button.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      touchState[direction] = true;
    }, { passive: false });
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(name, () => { touchState[direction] = false; });
    }
  });
  document.querySelector('#touchUse').addEventListener('click', () => interact());
  const updateTouch = () => {
    move.forward = (touchState.forward ? 1 : 0) - (touchState.back ? 1 : 0);
    move.right = (touchState.right ? 1 : 0) - (touchState.left ? 1 : 0);
  };

  let last = performance.now();
  let frameCount = 0;
  let frameWindowStart = last;
  let fps = 0;
  const frame = (now) => {
    const dt = Math.min(0.12, Math.max(0.001, (now - last) / 1000));
    last = now;
    frameCount++;
    if (now - frameWindowStart >= 1000) {
      fps = Math.round(frameCount * 1000 / (now - frameWindowStart));
      frameCount = 0;
      frameWindowStart = now;
    }
    updateTouch();
    if (started && !contextLost) controls(dt);
    world.update(dt);

    const lookDirection = new THREE.Vector3(
      -Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      -Math.cos(yaw) * Math.cos(pitch),
    );
    camera.position.copy(player);
    camera.lookAt(player.clone().add(lookDirection));

    near = started ? world.closest(player.x, player.z, 2.8) : null;
    if (near) {
      const text = near.type === 'door' && near.target === 'enter'
        ? level === 0
          ? (near.open ? `ENTRA · ${near.name}` : `APRI · ${near.name}`)
          : level === 1
            ? (near.open ? `ESCI · ${near.name}` : `APRI · ${near.name}`)
            : 'TORNA AL PIANO TERRA'
        : near.type === 'door'
          ? `${near.open ? 'CHIUDI' : 'APRI'} · ${near.name}`
          : near.name;
      const openThreshold = near.type === 'door' && near.target === 'enter' && near.open;
      promptEl.textContent = openThreshold
        ? `CAMMINA · ${level === 0 ? 'ENTRA' : 'ESCI'} · ${near.name}`
        : `[E] ${text}`;
      promptEl.style.display = 'block';
    } else {
      promptEl.style.display = 'none';
    }

    if (!contextLost) renderer.render(scene, camera);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  window.addEventListener('resize', resize);
  setObjective();

  if (new URLSearchParams(location.search).has('debug')) {
    Object.defineProperty(window, '__pixelDebug', {
      get: () => {
        let meshes = 0;
        let instances = 0;
        let staticMeshes = 0;
        let triangles = 0;
        scene.traverse((object) => {
          if (object.isMesh) {
            meshes++;
            if (object.isInstancedMesh) instances += object.count;
            if (object.userData.staticBatch) staticMeshes++;
            triangles += (object.geometry.index?.count ?? object.geometry.getAttribute('position')?.count ?? 0) / 3;
          }
        });
        return { x: player.x, z: player.z, y: player.y, yaw, level, started, near: near?.name || null, colliders: world.colliders.length, fps, meshes, staticMeshes, instances, triangles, drawCalls: renderer.info.render.calls, keys: [...keys], lookAt: (nextYaw, nextPitch = 0) => { yaw = nextYaw; pitch = Math.max(-0.72, Math.min(0.72, nextPitch)); },
        inspectPose: (x, y, z, nextYaw, nextPitch = 0, nextLevel = 1) => { player.set(x, y, z); yaw = nextYaw; pitch = Math.max(-0.72, Math.min(0.72, nextPitch)); level = nextLevel; keys.clear(); } };
      },
    });
  }
}
