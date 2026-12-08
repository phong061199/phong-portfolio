/* 3D avatar: undercut-hair typist (Meshy GLB, one fused mesh, decimated to 60k tris). No skeleton, so the animation is
   done in the vertex shader from per-vertex weights: head follows the pointer, forearms/hands type, torso breathes. */
(function () {
  var box = document.getElementById('avatar'), canvas = document.getElementById('c3d');
  if (!canvas || !window.THREE || !window.MD) return;
  var T = window.THREE, renderer;
  try { renderer = new T.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true }); } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = T.sRGBEncoding;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var scene = new T.Scene();
  var camera = new T.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.set(0.1, 1.75, 3.75); camera.lookAt(0.12, 0.8, 0); /* driven per frame by scroll position */
  scene.add(new T.HemisphereLight(0xffffff, 0x3b2a66, 0.7));
  var key = new T.DirectionalLight(0xffffff, 0.7); key.position.set(-1.5, 3, 4); scene.add(key);
  var rimL = new T.PointLight(0xa78bfa, 1.4, 0); rimL.position.set(-3, 1.6, -1.5); scene.add(rimL);
  var rimR = new T.PointLight(0xe879b9, 1.0, 0); rimR.position.set(3, 0.8, -1.5); scene.add(rimR);

  var rig = new T.Group(); rig.rotation.y = 0.8; rig.position.set(-0.1, 0, 0); scene.add(rig);
  var gc = document.createElement('canvas'); gc.width = gc.height = 128;
  (function () { var g = gc.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(232,121,185,0.55)'); gr.addColorStop(0.5, 'rgba(124,58,237,0.28)'); gr.addColorStop(1, 'rgba(124,58,237,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); })();
  var glow = new T.Mesh(new T.PlaneGeometry(3.6, 3.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(gc), transparent: true, depthWrite: false }));
  glow.position.set(0, 0.002, 0.0); glow.rotation.x = -Math.PI / 2; rig.add(glow);

  function bytes(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function loadTex(s, srgb) {
    return new Promise(function (ok) {
      var im = new Image(); im.onload = function () { var t = new T.Texture(im); t.flipY = false; t.anisotropy = 4; if (srgb) t.encoding = T.sRGBEncoding; t.needsUpdate = true; ok(t); };
      im.onerror = function () { ok(null); }; im.src = 'data:image/jpeg;base64,' + s;
    });
  }

  var MD = window.MD;
  Promise.all([loadTex(MD.tex[0], true), loadTex(MD.tex[1], false), loadTex(MD.tex[2], false)].concat(window.MB ? [loadTex(MB.tex[0], true), loadTex(MB.tex[1], false), loadTex(MB.tex[2], false)] : [])).then(function (tx) {
    if (!tx[0]) return;
    var raw = bytes(MD.geo).buffer, nv = MD.nv, o = 0;
    var pos = new Float32Array(raw, o, nv * 3); o += nv * 12;
    var uq = new Uint16Array(raw, o, nv * 2); o += nv * 4;
    var nor = new Int8Array(raw, o, nv * 4); o += nv * 4;
    var idx = new Uint32Array(raw, o, MD.ni);
    var geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new T.BufferAttribute(uq, 2, true));
    geo.setAttribute('normal', new T.BufferAttribute(nor, 4, true));
    geo.setIndex(new T.BufferAttribute(idx, 1));
    geo.boundingSphere = new T.Sphere(new T.Vector3(), 1.6);

    /* per-vertex weights (model space: y up, he faces +z, sits at z<0): x = head, y = left hand, z = right hand, w = torso */
    function sm(a, b, v) { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }
    var W = new Float32Array(nv * 4);
    for (var i = 0; i < nv; i++) {
      var x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
      var head = sm(0.37, 0.49, y) * (1 - sm(0.2, 0.3, z)) * (1 - sm(0.16, 0.26, Math.abs(x)) * (1 - sm(0.48, 0.54, y)));
      var fore = sm(0.045, 0.075, y) * (1 - sm(0.25, 0.3, y)) * sm(-0.12, 0.1, z) * (1 - sm(0.36, 0.42, z));
      var side = sm(-0.04, 0.04, x);
      var torso = sm(0.05, 0.25, y) * (1 - sm(-0.15, -0.05, z)) * sm(-0.58, -0.5, z) * (1 - sm(0.3, 0.4, Math.abs(x)));
      W[i * 4] = head; W[i * 4 + 1] = fore * (1 - side); W[i * 4 + 2] = fore * side; W[i * 4 + 3] = torso;
    }
    geo.setAttribute('aW', new T.BufferAttribute(W, 4));

    var U = { uFade: { value: 1 }, uT: { value: 0 }, uTyping: { value: 0 }, uBreath: { value: 0 }, uHeadM: { value: new T.Matrix3() }, uPivot: { value: new T.Vector3(0, 0.43, -0.3) } };
    var mat = new T.MeshStandardMaterial({ map: tx[0], metalnessMap: tx[1] || null, roughnessMap: tx[1] || null, metalness: 1, roughness: 1, side: T.DoubleSide });
    mat.onBeforeCompile = function (sh) {
      Object.assign(sh.uniforms, U);
      sh.fragmentShader = 'uniform float uFade;\nvarying vec3 vMP;\n' + sh.fragmentShader.replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n/* collar fix: hide the old melted collar, the grafted bust collar replaces it */\nif (vMP.y > 0.34 && abs(vMP.x) < 0.17 && vMP.z > -0.42 && vMP.z < 0.0) discard;\nif (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) > uFade) discard;')
        .replace('#include <map_fragment>', '#include <map_fragment>\n/* right-hand fix: skin-coloured texels that landed on the cuff or the keyboard are turned back into sleeve / keyboard colour */\n{ float skR = smoothstep(0.03, 0.2, diffuseColor.r - diffuseColor.b);\nbool boxR = vMP.x < 0.0 && vMP.x > -0.4 && vMP.z > -0.1 && vMP.z < 0.5 && vMP.y > 0.0 && vMP.y < 0.3;\nfloat fR = boxR ? skR : 0.0;\nfloat kzR = (1.0 - smoothstep(0.046, 0.056, vMP.y)) * smoothstep(0.02, 0.07, vMP.z);\nfloat czR = 1.0 - smoothstep(-0.036, -0.026, 0.342 * vMP.x + 0.94 * vMP.z);\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.73, 0.84), fR * kzR);\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.94, 0.93, 0.98), fR * czR); }');
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vMP;\nattribute vec4 aW;\nuniform float uT, uTyping, uBreath;\nuniform mat3 uHeadM;\nuniform vec3 uPivot;')
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = normalize(mix(objectNormal, uHeadM * objectNormal, aW.x));')
        .replace('#include <begin_vertex>', [
          '#include <begin_vertex>',
          'vMP = position;',
          'transformed = mix(transformed, uHeadM * (position - uPivot) + uPivot, aW.x);',
          'float ph = position.x * 30.0 + position.z * 12.0;',
          'float tl = 0.5 + 0.5 * sin(uT * 17.0 + ph), tr = 0.5 + 0.5 * sin(uT * 14.0 + ph + 2.0);',
          'transformed.y += uTyping * 0.009 * (aW.y * tl + aW.z * tr);',
          'transformed.z += uTyping * 0.004 * (aW.y * tl + aW.z * tr);',
          'transformed.z += aW.w * uBreath;', 'transformed.y += aW.w * uBreath * 0.5;'
        ].join('\n'));
    };
    var mdl = new T.Mesh(geo, mat); mdl.frustumCulled = false;
    var S = 0.85; mdl.scale.setScalar(S); mdl.position.y = 0.9515 * S; rig.add(mdl);

    /* ---------- hero bust: the supplied "Neon Calm" model (decimated 1.7M -> 100k tris). No rig, so the head
       is turned in the vertex shader around the neck; the shoulders stay put and breathe. ---------- */
    var bust = null, UB = { uFade: { value: 1 }, uBreath: { value: 0 }, uHeadM: { value: new T.Matrix3() }, uPivot: { value: new T.Vector3(0, -0.25, -0.03) } };
    if (window.MB && tx[3]) {
      var MBd = window.MB, braw = bytes(MBd.geo).buffer, bn = MBd.nv, bo = 0;
      var bpos = new Float32Array(braw, bo, bn * 3); bo += bn * 12;
      var buv = new Uint16Array(braw, bo, bn * 2); bo += bn * 4;
      var bnor = new Int8Array(braw, bo, bn * 4); bo += bn * 4;
      var bidx = new Uint32Array(braw, bo, MBd.ni);
      var bgeo = new T.BufferGeometry();
      bgeo.setAttribute('position', new T.BufferAttribute(bpos, 3));
      bgeo.setAttribute('uv', new T.BufferAttribute(buv, 2, true));
      bgeo.setAttribute('normal', new T.BufferAttribute(bnor, 4, true));
      bgeo.setIndex(new T.BufferAttribute(bidx, 1));
      bgeo.boundingSphere = new T.Sphere(new T.Vector3(), 1.6);
      var bmat = new T.MeshStandardMaterial({ map: tx[3], roughnessMap: tx[5] || null, metalness: 0, roughness: 1, side: T.DoubleSide });
      bmat.onBeforeCompile = function (sh) {
        Object.assign(sh.uniforms, UB);
        sh.fragmentShader = 'uniform float uFade;\n' + sh.fragmentShader.replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) > uFade) discard;');
        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', '#include <common>\nuniform float uBreath;\nuniform mat3 uHeadM;\nuniform vec3 uPivot;')
          .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nfloat hw = smoothstep(-0.28, -0.08, position.y) * (1.0 - smoothstep(0.26, 0.4, abs(position.x)) * (1.0 - smoothstep(-0.1, 0.0, position.y)));\nobjectNormal = normalize(mix(objectNormal, uHeadM * objectNormal, hw));')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = mix(transformed, uHeadM * (position - uPivot) + uPivot, hw);\ntransformed.y += uBreath * smoothstep(-0.2, -0.55, position.y);\ntransformed.z += uBreath * 0.6 * smoothstep(-0.2, -0.55, position.y);');
      };
      bust = new T.Mesh(bgeo, bmat); bust.frustumCulled = false;
      bust.scale.setScalar(0.62); bust.position.set(-0.05, 1.134, 0); scene.add(bust);
      bust.visible = false;

      /* ---------- the same head, grafted onto the seated character (old head was cut out of the mesh) ----------
         shares the bust geometry; the shader hides everything below the neck/collar and turns the head with the same matrix as the body model */
      var DH_OFF = new T.Vector3(-0.01, 0.52, -0.39); /* z pulled back so the grafted collar front lines up with the shirt front */
      var dhMat = new T.MeshStandardMaterial({ map: tx[3], roughnessMap: tx[5] || null, metalness: 0, roughness: 1, side: T.DoubleSide });
      dhMat.color.setRGB(0.974, 0.946, 0.893);
      dhMat.onBeforeCompile = function (sh) {
        Object.assign(sh.uniforms, U); sh.uniforms.uOff = { value: DH_OFF };
        sh.fragmentShader = 'uniform float uFade;\nvarying vec3 vBP;\n' + sh.fragmentShader.replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vBP.y < -0.36 || (vBP.y < 0.0 && abs(vBP.x) > 0.3)) discard;\nif (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) > uFade) discard;');
        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', '#include <common>\nuniform mat3 uHeadM;\nuniform vec3 uPivot;\nuniform vec3 uOff;\nvarying vec3 vBP;')
          .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvec3 pd = position * 0.5 + uOff;\nfloat hw = smoothstep(0.37, 0.49, pd.y) * (1.0 - smoothstep(0.16, 0.26, abs(pd.x)) * (1.0 - smoothstep(0.48, 0.54, pd.y)));\nobjectNormal = normalize(mix(objectNormal, uHeadM * objectNormal, hw));')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 pr = uHeadM * (pd - uPivot) + uPivot;\ntransformed = mix(position, (pr - uOff) * 2.0, hw);\nvBP = position;');
      };
      var deskHead = new T.Mesh(bgeo, dhMat); deskHead.frustumCulled = false;
      deskHead.scale.setScalar(0.5); deskHead.position.copy(DH_OFF); mdl.add(deskHead);
    }

    /* ---------- scroll-driven camera: one shot per section ----------
       sx/sy = where the figure sits on screen (fraction of width/height, +x right, +y down), alpha = canvas opacity,
       typ = keep hands typing, gaze = look at the camera when the pointer is idle. */
    var V = function (x, y, z) { return new T.Vector3(x, y, z); };
    var CLOSE = { cam: V(0.05, 1.8, 2.05), look: V(-0.05, 1.32, 0) };
    var FAR = { cam: V(0.1, 1.75, 4.7), look: V(0.12, 0.8, 0) };
    var SH_D = [ /* desktop / landscape */
      { c: CLOSE, roty: 0.8, sx: 0.0, sy: 0.0, alpha: 1, typ: 0, gaze: 1 },      /* hero: close-up, head follows the cursor */
      { c: CLOSE, roty: 0.8, sx: -0.32, sy: 0.0, alpha: 1, typ: 0, gaze: 1 },     /* about: close-up slides left */
      { c: FAR, roty: 0.8, sx: -0.2, sy: -0.07, alpha: 1, typ: 1, gaze: 0 },       /* what I do: pulls back, sits at the desk, typing */
      { c: FAR, roty: 0.8, sx: -0.55, sy: 0.18, alpha: 0, typ: 1, gaze: 0 },      /* journey: drifts off left and fades */
      { c: FAR, roty: 0.8, sx: -0.55, sy: 0.18, alpha: 0, typ: 1, gaze: 0 }
    ];
    var SH_M = [ /* phone / portrait: figure stays in the top band, text scrolls over it dimmed */
      { c: { cam: V(0.05, 1.8, 4.2), look: V(-0.05, 1.32, 0) }, roty: 0.8, sx: 0, sy: -0.27, alpha: 1, typ: 0, gaze: 1 },
      { c: { cam: V(0.05, 1.8, 2.5), look: V(-0.05, 1.32, 0) }, roty: 0.8, sx: 0, sy: -0.2, alpha: 0.3, typ: 0, gaze: 1 },
      { c: { cam: V(0.1, 1.75, 4.6), look: V(0.12, 0.8, 0) }, roty: 0.8, sx: 0, sy: -0.2, alpha: 0.3, typ: 1, gaze: 0 },
      { c: FAR, roty: 0.8, sx: 0, sy: -0.2, alpha: 0, typ: 1, gaze: 0 },
      { c: FAR, roty: 0.8, sx: 0, sy: -0.2, alpha: 0, typ: 1, gaze: 0 }
    ];
    var SECS = ['gioi-thieu', 'lam-gi', 'hanh-trinh', 'du-an'].map(function (id) { return document.getElementById(id); });
    var glowEl = document.getElementById('stageglow');
    function sm01(a, b, v) { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }
    function lerp(a, b, t) { return a + (b - a) * t; }

    var headWB = new T.Vector3(), headPB = new T.Vector3(), bhx = 0, bhy = 0, yawB = 0, pitchB = -0.2, eulB = new T.Euler(0, 0, 0, 'YXZ'), m4B = new T.Matrix4();
    var cam = { pos: CLOSE.cam.clone(), look: CLOSE.look.clone(), roty: 0.8, sx: 0, sy: 0, alpha: 0, typ: 0, gaze: 1 };
    var tmpA = new T.Vector3(), tmpB = new T.Vector3(), headW = new T.Vector3(), headP = new T.Vector3();
    var W = 1, H = 1;
    function resize() {
      W = window.innerWidth; H = window.innerHeight; if (!W || !H) return;
      renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    }
    resize(); window.addEventListener('resize', resize);

    var px = null, py = null, lastMove = 0, yaw = 0, pitch = 0, nod = -1, typing = 0, typingGoal = 1, phaseLeft = 6, last = performance.now();
    var born = performance.now(), spS = 0, eul = new T.Euler(0, 0, 0, 'YXZ'), m4 = new T.Matrix4();
    function clamp(v) { return Math.max(-1, Math.min(1, v)); }
    window.addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; lastMove = performance.now(); }, { passive: true });
    window.addEventListener('pointerdown', function (e) { px = e.clientX; py = e.clientY; lastMove = performance.now(); }, { passive: true });
    window.addEventListener('dblclick', function () { nod = 0; });

    function scrollProgress() {
      var vh = H, sp = 0;
      for (var i = 0; i < SECS.length; i++) {
        var el = SECS[i]; if (!el) continue;
        sp += sm01(vh * 0.92, vh * 0.28, el.getBoundingClientRect().top);
      }
      return sp;
    }

    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now; var t = now / 1000;
      var worksOpen = document.body.classList.contains('on-works');
      var SH = (W / H < 0.95 || W < 760) ? SH_M : SH_D;

      /* which shot are we in */
      var sp = scrollProgress();
      spS = reduce ? sp : spS + (sp - spS) * (1 - Math.exp(-dt * 4.5));
      var k = Math.min(SH.length - 2, Math.floor(spS + 1e-6)), f = spS - k; if (spS >= SH.length - 1) { k = SH.length - 2; f = 1; }
      var A = SH[k], B = SH[k + 1];
      tmpA.copy(A.c.cam).lerp(B.c.cam, f); tmpB.copy(A.c.look).lerp(B.c.look, f);
      var intro = reduce ? 1 : sm01(0, 1.8, (now - born) / 1000);          /* page-load dolly-in */
      var ik = 1 - intro;
      var goalAlpha = worksOpen ? 0 : lerp(A.alpha, B.alpha, f) * sm01(0, 0.6, (now - born) / 1000 / 1.0);
      var kk = 1 - Math.exp(-dt * 8);
      cam.pos.lerp(tmpA, reduce ? 1 : kk); cam.look.lerp(tmpB, reduce ? 1 : kk);
      cam.roty += (lerp(A.roty, B.roty, f) - cam.roty) * kk;
      cam.sx += (lerp(A.sx, B.sx, f) - cam.sx) * kk; cam.sy += (lerp(A.sy, B.sy, f) - cam.sy) * kk;
      cam.typ += (lerp(A.typ, B.typ, f) - cam.typ) * kk; cam.gaze += (lerp(A.gaze, B.gaze, f) - cam.gaze) * kk;
      cam.alpha += (goalAlpha - cam.alpha) * (1 - Math.exp(-dt * 6));

      if (cam.alpha < 0.004) { canvas.style.opacity = 0; glowEl.style.opacity = 0; return; }

      camera.position.copy(cam.pos); camera.position.z += ik * 1.4; camera.position.y += ik * 0.25;
      camera.lookAt(cam.look);
      var offX = -cam.sx * W - ik * 0.0, offY = -(cam.sy + ik * 0.06) * H;
      camera.setViewOffset(W, H, offX, offY, W, H);
      rig.rotation.y = cam.roty;
      canvas.style.opacity = cam.alpha.toFixed(3);

      /* typing cycle (always typing in the desk shot) */
      phaseLeft -= dt;
      if (phaseLeft <= 0) { if (typingGoal > 0.5) { typingGoal = 0; phaseLeft = 1.1 + Math.random() * 1.4; } else { typingGoal = 1; phaseLeft = 5 + Math.random() * 5; } }
      var goal = Math.max(typingGoal, cam.typ);
      typing += (goal - typing) * (1 - Math.exp(-dt * 5));

      /* where is the head on screen? (for gaze + glow) */
      rig.updateMatrixWorld(true); camera.updateMatrixWorld(true);
      headW.set(0, 0.72, -0.27); mdl.localToWorld(headW); headP.copy(headW).project(camera);
      var hx = (headP.x * 0.5 + 0.5) * W, hy = (0.5 - headP.y * 0.5) * H;
      /* hero shot = bust; it dissolves into the desk character as the about shot arrives */
      var bf = bust ? 1 - sm01(0.05, 0.8, spS) : 0, df = bust ? sm01(0.2, 0.95, spS) : 1;
      if (bust) {
        bust.visible = bf > 0.003; mdl.visible = df > 0.003; UB.uFade.value = bf; U.uFade.value = df;
        bust.position.y = 1.134 + (reduce ? 0 : Math.sin(t * 1.1) * 0.008);
        bust.updateMatrixWorld(true); headWB.set(0, 0.3, 0.1); bust.localToWorld(headWB); headPB.copy(headWB).project(camera);
        bhx = (headPB.x * 0.5 + 0.5) * W; bhy = (0.5 - headPB.y * 0.5) * H;
        if (bf > 0.5) { hx = bhx; hy = bhy; }
      }
      glowEl.style.opacity = (cam.alpha * 0.9).toFixed(3);
      glowEl.style.transform = 'translate(' + hx.toFixed(1) + 'px,' + (hy + H * 0.1).toFixed(1) + 'px)';

      /* head: look at the camera when idle (close-ups), at the screen when seated, follow the cursor while it moves */
      var pointerOn = px !== null && now - lastMove < 2800;
      var camYaw = Math.atan2(camera.position.x - headW.x, camera.position.z - headW.z) - cam.roty;
      var idleYaw = lerp(Math.sin(t * 0.7) * 0.05, camYaw + Math.sin(t * 0.8) * 0.05, cam.gaze);
      var gy = Math.max(-0.75, Math.min(0.35, idleYaw)), gp = 0.03 + (1 - typing) * 0.03 + cam.gaze * 0.02;
      if (pointerOn) {
        var tx = clamp((px - hx) / (W * 0.3)), ty = clamp((py - hy) / (H * 0.3));
        gy = Math.max(-0.75, Math.min(0.35, camYaw + tx * 0.55 * (0.4 + 0.6 * cam.gaze))); gp = ty * 0.3;
      }
      if (reduce) { gy = Math.max(-0.75, Math.min(0.35, camYaw * cam.gaze)); gp = 0.03; }
      var k2 = 1 - Math.exp(-dt * 6); yaw += (gy - yaw) * k2; pitch += (gp - pitch) * k2;
      var nodOff = 0;
      if (nod >= 0) { nod += dt; nodOff = Math.sin(nod * Math.PI * 4) * 0.18 * Math.max(0, 1 - nod / 0.9); if (nod > 0.9) nod = -1; }
      eul.set(pitch + nodOff + Math.sin(t * 9) * 0.01 * typing, yaw, Math.sin(t * 0.7) * 0.01);
      U.uHeadM.value.setFromMatrix4(m4.makeRotationFromEuler(eul));
      U.uT.value = t; U.uTyping.value = reduce ? 0 : typing; U.uBreath.value = reduce ? 0 : Math.sin(t * 1.7) * 0.004;
      if (bust && bust.visible) {
        /* bust head: idles with a slow sway, tilts up to meet the camera, follows the cursor while it moves */
        var gyB = Math.sin(t * 0.7) * 0.07, gpB = -0.2 + Math.sin(t * 0.9) * 0.03;
        if (pointerOn) { gyB = clamp((px - bhx) / (W * 0.3)) * 0.6; gpB = -0.2 + clamp((py - bhy) / (H * 0.3)) * 0.35; }
        if (reduce) { gyB = 0; gpB = -0.2; }
        yawB += (gyB - yawB) * k2; pitchB += (gpB - pitchB) * k2;
        eulB.set(pitchB + nodOff, yawB, Math.sin(t * 0.7) * 0.012 + yawB * -0.08);
        UB.uHeadM.value.setFromMatrix4(m4B.makeRotationFromEuler(eulB));
        UB.uBreath.value = reduce ? 0 : Math.sin(t * 1.7) * 0.012;
      }
      renderer.render(scene, camera);
    }
    function loop(now) { frame(now); requestAnimationFrame(loop); }
    if (reduce) { typing = 0; typingGoal = 0; }
    document.addEventListener('visibilitychange', function () { last = performance.now(); });
    requestAnimationFrame(function (n) { last = n; loop(n); });
  });
})();
