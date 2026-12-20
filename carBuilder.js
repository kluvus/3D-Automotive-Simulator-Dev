import * as THREE from 'three';
import { getSharedPBRTextures, createGaugeTextures, createInfotainmentScreen } from './textures.js';

function createRoundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const cr = Math.min(r, hw * 0.48, hh * 0.48);
  s.moveTo(-hw + cr, -hh);
  s.lineTo(hw - cr, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  s.lineTo(hw, hh - cr);
  s.quadraticCurveTo(hw, hh, hw - cr, hh);
  s.lineTo(-hw + cr, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  s.lineTo(-hw, -hh + cr);
  s.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
  return s;
}

function extrudeCenteredX(shape, depth, bevel = 0.05, segments = 3, curveSegments = 12) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: segments,
    curveSegments
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function createLatheTireGeometry(outerRadius, width, rimRadius) {
  const hw = width * 0.5;
  const shoulder = outerRadius * 0.94;
  const treadR = outerRadius;
  const pts = [
    new THREE.Vector2(rimRadius, -hw * 0.86),
    new THREE.Vector2(rimRadius + 0.025, -hw * 0.96),
    new THREE.Vector2(shoulder, -hw),
    new THREE.Vector2(treadR, -hw * 0.82),
    new THREE.Vector2(treadR, 0),
    new THREE.Vector2(treadR, hw * 0.82),
    new THREE.Vector2(shoulder, hw),
    new THREE.Vector2(rimRadius + 0.025, hw * 0.96),
    new THREE.Vector2(rimRadius, hw * 0.86)
  ];
  const geo = new THREE.LatheGeometry(pts, 26);
  geo.rotateZ(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function createWheelSpokesGroup(style, rimRadius, tireWidth, rimMat, darkAccentMat, chromeMat, accentRedMat) {
  const g = new THREE.Group();
  const faceX = tireWidth * 0.36;
  const innerR = rimRadius * 0.24;

  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(rimRadius * 0.96, rimRadius * 0.92, tireWidth * 0.78, 24, 1, true),
    darkAccentMat
  );
  barrel.rotation.z = Math.PI / 2;
  g.add(barrel);

  const outerLip = new THREE.Mesh(
    new THREE.TorusGeometry(rimRadius * 0.98, 0.017, 8, 26),
    chromeMat
  );
  outerLip.rotation.y = Math.PI / 2;
  outerLip.position.x = tireWidth * 0.44;
  g.add(outerLip);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(innerR, innerR * 1.15, 0.06, 16),
    rimMat
  );
  hub.rotation.z = Math.PI / 2;
  hub.position.x = faceX - 0.02;
  g.add(hub);

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(innerR * 0.55, innerR * 0.55, 0.075, 14),
    style === 'centerlock' ? accentRedMat : chromeMat
  );
  cap.rotation.z = Math.PI / 2;
  cap.position.x = faceX - 0.01;
  g.add(cap);

  if (style !== 'centerlock' && style !== 'turbofan') {
    const lugGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.028, 6);
    lugGeo.rotateZ(Math.PI / 2);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const lug = new THREE.Mesh(lugGeo, chromeMat);
      lug.position.set(faceX + 0.012, Math.cos(a) * innerR * 0.7, Math.sin(a) * innerR * 0.7);
      g.add(lug);
    }
  }

  const spokeLen = rimRadius * 0.94 - innerR * 0.7;
  const spokeMid = innerR * 0.7 + spokeLen * 0.5;

  if (style === 'forged5') {
    const spokeGeo = new THREE.BoxGeometry(0.026, spokeLen, 0.022);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      for (const side of [-1, 1]) {
        const spokeGroup = new THREE.Group();
        spokeGroup.rotation.x = a;
        const spoke = new THREE.Mesh(spokeGeo, rimMat);
        spoke.position.set(faceX, spokeMid, side * 0.032);
        spoke.rotation.x = side * 0.14;
        spokeGroup.add(spoke);
        g.add(spokeGroup);
      }
    }
  } else if (style === 'mesh') {
    const spokeGeo = new THREE.BoxGeometry(0.022, spokeLen * 1.03, 0.016);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      for (const side of [-1, 1]) {
        const spokeGroup = new THREE.Group();
        spokeGroup.rotation.x = a;
        const spoke = new THREE.Mesh(spokeGeo, rimMat);
        spoke.position.set(faceX - 0.005, spokeMid, side * 0.022);
        spoke.rotation.x = side * 0.28;
        spokeGroup.add(spoke);
        g.add(spokeGroup);
      }
    }
  } else if (style === 'centerlock') {
    const spokeGeo = new THREE.BoxGeometry(0.03, spokeLen, 0.026);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const spokeGroup = new THREE.Group();
      spokeGroup.rotation.x = a;
      const spoke = new THREE.Mesh(spokeGeo, rimMat);
      spoke.position.set(faceX, spokeMid, 0);
      spokeGroup.add(spoke);
      g.add(spokeGroup);
    }
    const lockRing = new THREE.Mesh(new THREE.TorusGeometry(rimRadius * 0.56, 0.01, 8, 22), darkAccentMat);
    lockRing.rotation.y = Math.PI / 2;
    lockRing.position.x = faceX;
    g.add(lockRing);
  } else if (style === 'dish') {
    const deepLip = new THREE.Mesh(new THREE.CylinderGeometry(rimRadius * 0.95, rimRadius * 0.95, tireWidth * 0.24, 24, 1, true), chromeMat);
    deepLip.rotation.z = Math.PI / 2;
    deepLip.position.x = tireWidth * 0.32;
    g.add(deepLip);
    const spokeGeo = new THREE.BoxGeometry(0.026, spokeLen * 0.9, 0.044);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const spokeGroup = new THREE.Group();
      spokeGroup.rotation.x = a;
      const spoke = new THREE.Mesh(spokeGeo, rimMat);
      spoke.position.set(faceX - 0.045, spokeMid * 0.95, 0);
      spokeGroup.add(spoke);
      g.add(spokeGroup);
    }
  } else if (style === 'turbofan') {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(rimRadius * 0.93, rimRadius * 0.93, 0.022, 24), rimMat);
    disc.rotation.z = Math.PI / 2;
    disc.position.x = faceX + 0.005;
    g.add(disc);
    const vaneGeo = new THREE.BoxGeometry(0.028, rimRadius * 0.32, 0.014);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const vaneGroup = new THREE.Group();
      vaneGroup.rotation.x = a;
      const vane = new THREE.Mesh(vaneGeo, darkAccentMat);
      vane.position.set(faceX + 0.014, rimRadius * 0.72, 0);
      vane.rotation.x = 0.35;
      vaneGroup.add(vane);
      g.add(vaneGroup);
    }
  } else {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rimRadius * 0.92, 0.02, 8, 24), darkAccentMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = faceX + 0.018;
    g.add(ring);
    const spokeGeo = new THREE.BoxGeometry(0.036, spokeLen, 0.056);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const spokeGroup = new THREE.Group();
      spokeGroup.rotation.x = a;
      const spoke = new THREE.Mesh(spokeGeo, rimMat);
      spoke.position.set(faceX - 0.01, spokeMid, 0);
      spokeGroup.add(spoke);
      g.add(spokeGroup);
    }
  }

  return g;
}

function build3DEmblem(car, chromeMat, accentMat, darkMat) {
  const g = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.045, 0.012, 16), chromeMat);
  basePlate.rotation.x = Math.PI / 2;
  g.add(basePlate);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.006, 6, 16), chromeMat);
  ring.position.z = 0.006;
  g.add(ring);

  const innerDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.008, 16), darkMat);
  innerDisc.rotation.x = Math.PI / 2;
  innerDisc.position.z = 0.005;
  g.add(innerDisc);

  const crest = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.024, 0.01), accentMat);
  crest.rotation.z = Math.PI / 4;
  crest.position.z = 0.008;
  g.add(crest);
  return g;
}

function buildBrandGrille(car, chromeMat, darkMeshMat, carbonMat, accentRedMat) {
  const g = new THREE.Group();
  const type = car.grilleType;
  const gW = car.width * (car.bodyType === 'suv' ? 0.56 : 0.48);
  const gH = car.bodyType === 'suv' ? 0.34 : car.bodyType === 'hypercar' ? 0.19 : 0.24;

  const addHoneycomb = (w, h, zOff = 0, barsV = 0, barsH = 3) => {
    const backing = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.034), darkMeshMat);
    backing.position.z = zOff - 0.006;
    g.add(backing);
    for (let i = 0; i < barsH; i++) {
      const y = -h * 0.36 + (i / Math.max(barsH - 1, 1)) * h * 0.72;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, 0.012, 0.044), darkMeshMat);
      bar.position.set(0, y, zOff + 0.008);
      g.add(bar);
    }
    for (let i = 0; i < barsV; i++) {
      const x = -w * 0.44 + (i / Math.max(barsV - 1, 1)) * w * 0.88;
      const vbar = new THREE.Mesh(new THREE.BoxGeometry(0.012, h * 0.88, 0.046), chromeMat);
      vbar.position.set(x, 0, zOff + 0.012);
      g.add(vbar);
    }
  };

  if (type === 'kidney') {
    const kw = gW * 0.43;
    for (const side of [-1, 1]) {
      const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(createRoundedRectShape(kw, gH, 0.05), { depth: 0.03, bevelEnabled: false, curveSegments: 8 }), chromeMat);
      frame.position.set(side * (kw * 0.56), 0, -0.01);
      g.add(frame);
      const inner = new THREE.Mesh(new THREE.ExtrudeGeometry(createRoundedRectShape(kw * 0.86, gH * 0.84, 0.04), { depth: 0.034, bevelEnabled: false, curveSegments: 8 }), darkMeshMat);
      inner.position.set(side * (kw * 0.56), 0, -0.006);
      g.add(inner);
      for (let s = -3; s <= 3; s++) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.011, gH * 0.8, 0.04), darkMeshMat);
        slat.position.set(side * (kw * 0.56) + s * (kw * 0.1), 0, 0.014);
        g.add(slat);
      }
    }
  } else if (type === 'panamericana') {
    const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(createRoundedRectShape(gW, gH, 0.06), { depth: 0.035, bevelEnabled: false, curveSegments: 8 }), chromeMat);
    frame.position.z = -0.015;
    g.add(frame);
    addHoneycomb(gW * 0.92, gH * 0.86, 0, 9, 2);
    const starRing = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.009, 8, 20), chromeMat);
    starRing.position.z = 0.03;
    g.add(starRing);
  } else if (type === 'horseshoe') {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(gH * 0.58, 0.02, 8, 18, Math.PI * 1.45), chromeMat);
    arch.rotation.z = -Math.PI * 0.22;
    arch.position.set(0, -0.01, 0.02);
    g.add(arch);
    const centerMesh = new THREE.Mesh(new THREE.CylinderGeometry(gH * 0.56, gH * 0.58, 0.03, 18), darkMeshMat);
    centerMesh.rotation.x = Math.PI / 2;
    centerMesh.position.set(0, -0.01, 0);
    g.add(centerMesh);
    for (const side of [-1, 1]) {
      const sideVent = new THREE.Mesh(new THREE.BoxGeometry(gW * 0.45, gH * 0.72, 0.03), darkMeshMat);
      sideVent.position.set(side * gW * 0.52, -0.02, -0.02);
      g.add(sideVent);
    }
  } else if (type === 'spindle') {
    const s = new THREE.Shape();
    s.moveTo(-gW * 0.52, gH * 0.55);
    s.lineTo(gW * 0.52, gH * 0.55);
    s.lineTo(gW * 0.34, 0);
    s.lineTo(gW * 0.58, -gH * 0.55);
    s.lineTo(-gW * 0.58, -gH * 0.55);
    s.lineTo(-gW * 0.34, 0);
    s.closePath();
    const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2 }), chromeMat);
    frame.position.z = -0.015;
    g.add(frame);
    const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }), darkMeshMat);
    mesh.scale.set(0.92, 0.9, 1);
    mesh.position.z = -0.008;
    g.add(mesh);
  } else if (type === 'scudetto') {
    const tri = new THREE.Shape();
    tri.moveTo(-gH * 0.55, gH * 0.55);
    tri.lineTo(gH * 0.55, gH * 0.55);
    tri.lineTo(0, -gH * 0.62);
    tri.closePath();
    const shield = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 }), chromeMat);
    g.add(shield);
    const inner = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.045, bevelEnabled: false }), darkMeshMat);
    inner.scale.set(0.84, 0.84, 1);
    inner.position.z = 0.004;
    g.add(inner);
    addHoneycomb(gW * 1.1, gH * 0.42, -0.015, 0, 2);
  } else if (type === 'luxury') {
    const tallH = gH * 1.25;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(gW * 0.78, tallH, 0.05), chromeMat);
    frame.position.y = 0.03;
    g.add(frame);
    addHoneycomb(gW * 0.72, tallH * 0.9, 0.015, 11, 0);
    const ornament = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.075, 8), chromeMat);
    ornament.position.set(0, tallH * 0.5 + 0.06, 0.01);
    g.add(ornament);
  } else if (type === 'bentley') {
    const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(createRoundedRectShape(gW * 0.95, gH * 1.05, 0.06), { depth: 0.04, bevelEnabled: false, curveSegments: 8 }), chromeMat);
    frame.position.z = -0.012;
    g.add(frame);
    addHoneycomb(gW * 0.88, gH * 0.95, 0.006, 7, 4);
  } else if (type === 'lambo' || type === 'mclaren' || type === 'ferrari' || type === 'koenigsegg' || type === 'pagani') {
    addHoneycomb(gW * 1.18, gH * 0.82, -0.01, 0, 3);
    for (const side of [-1, 1]) {
      const intake = new THREE.Mesh(new THREE.BoxGeometry(gW * 0.36, gH * 0.78, 0.055), carbonMat);
      intake.position.set(side * gW * 0.62, -0.01, -0.02);
      intake.rotation.y = side * 0.18;
      g.add(intake);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(gW * 0.34, 0.016, 0.065), accentRedMat);
      blade.position.set(side * gW * 0.62, -gH * 0.2, 0.01);
      g.add(blade);
    }
  } else {
    const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(createRoundedRectShape(gW, gH, 0.04), { depth: 0.03, bevelEnabled: false, curveSegments: 8 }), darkMeshMat);
    frame.position.z = -0.01;
    g.add(frame);
    addHoneycomb(gW * 0.94, gH * 0.86, 0.006, type === 'trident' ? 8 : type === 'rover' ? 6 : 0, 3);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(gW * 0.92, 0.016, 0.042), type === 'muscle' || type === 'gtr' ? accentRedMat : chromeMat);
    bar.position.z = 0.015;
    g.add(bar);
  }

  // Deep Volumetric Lower Air Intakes with Mesh Grille & Aero Canards
  const lowerW = car.width * 0.34;
  for (const side of [-1, 1]) {
    const ductCavity = new THREE.Mesh(new THREE.BoxGeometry(lowerW, 0.13, 0.12), darkMeshMat);
    ductCavity.position.set(side * car.width * 0.32, -gH * 0.56, -0.06);
    ductCavity.rotation.y = side * 0.16;
    g.add(ductCavity);

    const meshSlate = new THREE.Mesh(new THREE.BoxGeometry(lowerW * 0.92, 0.014, 0.13), carbonMat);
    meshSlate.position.set(side * car.width * 0.32, -gH * 0.56, -0.045);
    meshSlate.rotation.y = side * 0.16;
    g.add(meshSlate);

    const canard = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.014, 0.16), carbonMat);
    canard.position.set(side * (car.width * 0.48), -gH * 0.44, -0.08);
    canard.rotation.z = side * -0.18;
    g.add(canard);
  }

  return g;
}

export function buildCar(car, rendererAnisotropy = 8) {
  const pbr = getSharedPBRTextures(rendererAnisotropy);
  const gauges = createGaugeTextures(car, rendererAnisotropy);
  const infotainment = createInfotainmentScreen(Math.min(rendererAnisotropy, 4));

  const root = new THREE.Group();
  root.name = `car-${car.id}`;

  const L = car.length;
  const W = car.width;
  const H = car.height;
  const halfL = L * 0.5;
  const halfW = W * 0.5;
  const clearance = car.clearance;
  const wheelR = car.wheelRadius;
  const wheelbase = Math.min(car.wheelbase, L * 0.66);
  const frontAxleZ = wheelbase * 0.49;
  const rearAxleZ = -wheelbase * 0.51;

  const isHyper = car.bodyType === 'hypercar';
  const isSuv = car.bodyType === 'suv';
  const isWagon = car.bodyType === 'wagon';
  const isHatch = car.bodyType === 'hatchback';
  const isSedan = car.bodyType === 'sedan';
  const isBoxy = car.boxy;

  const hoodH = clearance + (isHyper ? 0.53 : isSuv ? 0.84 : 0.63);
  const beltY = hoodH + (isSuv ? 0.06 : 0.04);
  const roofY = H;
  const trunkH = isSuv ? H * 0.8 : isWagon || isHatch ? H * 0.78 : hoodH + 0.14;

  const windBaseZ = isHyper ? halfL * 0.42 : isSuv ? halfL * 0.24 : halfL * 0.26;
  const roofStartZ = windBaseZ - (isHyper ? 0.55 : isSuv ? 0.36 : 0.48);
  const roofEndZ = isSuv || isWagon || isHatch ? -halfL * 0.72 : isSedan ? -halfL * 0.36 : -halfL * 0.26;
  const rearGlassEndZ = isSuv || isWagon || isHatch ? -halfL * 0.92 : -halfL * 0.74;

  const doorFrontZ = windBaseZ - 0.04;
  const doorRearZ = isSedan || isWagon || isSuv ? -halfL * 0.38 : -halfL * 0.34;
  const doorLen = Math.max(0.78, doorFrontZ - doorRearZ);

  // Automotive High-Contrast PBR Materials
  const bodyPaintMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(car.defaultColor),
    metalness: 0.38,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 2.2
  });

  const carbonMat = new THREE.MeshPhysicalMaterial({
    map: pbr.carbon.colorMap,
    bumpMap: pbr.carbon.bumpMap,
    bumpScale: 0.008,
    roughnessMap: pbr.carbon.roughnessMap,
    roughness: 0.36,
    metalness: 0.28,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.8
  });

  const leatherMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x1f232b),
    map: pbr.leather.colorMap,
    bumpMap: pbr.leather.bumpMap,
    bumpScale: 0.014,
    roughnessMap: pbr.leather.roughnessMap,
    roughness: 0.7,
    metalness: 0.05
  });

  const stitchAccentMat = new THREE.MeshStandardMaterial({
    color: 0xd9383a,
    roughness: 0.55,
    metalness: 0.1
  });

  const brushedAlumMat = new THREE.MeshStandardMaterial({
    color: 0xd0d8e4,
    map: pbr.brushedMetal.colorMap,
    bumpMap: pbr.brushedMetal.bumpMap,
    bumpScale: 0.006,
    roughnessMap: pbr.brushedMetal.roughnessMap,
    roughness: 0.28,
    metalness: 0.9,
    envMapIntensity: 1.8
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf6f9ff,
    metalness: 0.98,
    roughness: 0.06,
    envMapIntensity: 2.1
  });

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x6f8ec8,
    metalness: 0.96,
    roughness: 0.14,
    envMapIntensity: 2.0
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x10131a,
    roughness: 0.5,
    metalness: 0.22
  });

  // Fast glossy translucent Glass (no heavy transmission pass on Mali-G57!)
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0a1420,
    metalness: 0.9,
    roughness: 0.05,
    transparent: true,
    opacity: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 2.2,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const caliperMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(car.caliperColor),
    metalness: 0.45,
    roughness: 0.24,
    clearcoat: 0.9
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xd8dee9,
    metalness: 0.92,
    roughness: 0.16,
    envMapIntensity: 1.9
  });

  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x1b1d23,
    map: pbr.tireTread.colorMap,
    bumpMap: pbr.tireTread.bumpMap,
    bumpScale: 0.022,
    roughnessMap: pbr.tireTread.roughnessMap,
    roughness: 0.84,
    metalness: 0.04
  });

  const discMat = new THREE.MeshStandardMaterial({
    color: 0xc8d0dc,
    map: pbr.brakeDisc.colorMap,
    bumpMap: pbr.brakeDisc.bumpMap,
    bumpScale: 0.015,
    roughnessMap: pbr.brakeDisc.roughnessMap,
    roughness: 0.32,
    metalness: 0.88
  });

  const drlMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe8f7ff,
    emissiveIntensity: 3.0,
    roughness: 0.12
  });

  const tailEmissiveMat = new THREE.MeshStandardMaterial({
    color: 0x450408,
    emissive: 0xff1624,
    emissiveIntensity: 1.85,
    roughness: 0.14
  });

  const turnLeftMat = new THREE.MeshStandardMaterial({
    color: 0x4a2800,
    emissive: 0xff9200,
    emissiveIntensity: 0,
    roughness: 0.18
  });

  const turnRightMat = new THREE.MeshStandardMaterial({
    color: 0x4a2800,
    emissive: 0xff9200,
    emissiveIntensity: 0,
    roughness: 0.18
  });

  const reverseLightMat = new THREE.MeshStandardMaterial({
    color: 0x8899aa,
    emissive: 0xffffff,
    emissiveIntensity: 0,
    roughness: 0.18
  });

  const accentRedMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    metalness: 0.5,
    roughness: 0.24
  });

  const ambientLedMat = new THREE.MeshStandardMaterial({
    color: 0x00d2ff,
    emissive: 0x00d2ff,
    emissiveIntensity: 2.6,
    roughness: 0.2
  });

  const underglowMat = new THREE.MeshBasicMaterial({
    color: 0x00d2ff,
    transparent: true,
    opacity: 0.0
  });

  const bodyChassisGroup = new THREE.Group();
  root.add(bodyChassisGroup);

  // 1. Floorpan + Side Skirts + Carbon Diffuser + Front Splitter
  const floorShape = new THREE.Shape();
  floorShape.moveTo(-halfL + 0.18, clearance);
  floorShape.lineTo(halfL - 0.16, clearance);
  floorShape.lineTo(halfL - 0.12, clearance + 0.1);
  floorShape.lineTo(-halfL + 0.12, clearance + 0.1);
  floorShape.closePath();
  const floorMesh = new THREE.Mesh(extrudeCenteredX(floorShape, W * 0.86, 0.03, 2, 8), darkTrimMat);
  floorMesh.castShadow = true;
  floorMesh.receiveShadow = true;
  bodyChassisGroup.add(floorMesh);

  for (const side of [-1, 1]) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.065, wheelbase * 0.72), carbonMat);
    skirt.position.set(side * (halfW - 0.03), clearance + 0.025, -0.02);
    skirt.castShadow = true;
    bodyChassisGroup.add(skirt);

    // Side aerodynamic intake scoops behind doors
    const sideIntake = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.28), darkTrimMat);
    sideIntake.position.set(side * (halfW - 0.01), clearance + 0.34, doorRearZ - 0.12);
    bodyChassisGroup.add(sideIntake);

    const sideIntakeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.18, 0.03), carbonMat);
    sideIntakeMesh.position.set(side * (halfW - 0.005), clearance + 0.34, doorRearZ - 0.02);
    bodyChassisGroup.add(sideIntakeMesh);
  }

  const splitter = new THREE.Mesh(new THREE.BoxGeometry(W * 0.96, 0.032, 0.28), carbonMat);
  splitter.position.set(0, clearance + 0.015, halfL - 0.06);
  splitter.castShadow = true;
  bodyChassisGroup.add(splitter);

  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.14, 0.22), carbonMat);
  diffuser.position.set(0, clearance + 0.08, -halfL + 0.08);
  bodyChassisGroup.add(diffuser);
  for (let f = -3; f <= 3; f++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.16, 0.26), carbonMat);
    fin.position.set(f * (W * 0.11), clearance + 0.075, -halfL + 0.06);
    bodyChassisGroup.add(fin);
  }

  // 2. Sculpted Front Fascia & Fenders (optimized bevel/curve segments!)
  const frontNoseShape = new THREE.Shape();
  frontNoseShape.moveTo(doorFrontZ, clearance + 0.08);
  frontNoseShape.lineTo(halfL - 0.08, clearance + 0.07);
  if (isBoxy) {
    frontNoseShape.lineTo(halfL, clearance + 0.24);
    frontNoseShape.lineTo(halfL - 0.03, hoodH * 0.94);
  } else {
    frontNoseShape.quadraticCurveTo(halfL + 0.05, clearance + 0.24, halfL - 0.06, hoodH * 0.72);
  }
  frontNoseShape.quadraticCurveTo(halfL - 0.2, hoodH * 0.94, windBaseZ, hoodH * 0.92);
  frontNoseShape.lineTo(doorFrontZ, clearance + 0.08);

  const frontNoseCenter = new THREE.Mesh(extrudeCenteredX(frontNoseShape, W * 0.62, 0.065, 3, 12), bodyPaintMat);
  frontNoseCenter.castShadow = true;
  frontNoseCenter.receiveShadow = true;
  bodyChassisGroup.add(frontNoseCenter);

  const fenderW = W * 0.18;
  for (const side of [-1, 1]) {
    const fShape = new THREE.Shape();
    fShape.moveTo(doorFrontZ, clearance + 0.09);
    fShape.lineTo(frontAxleZ - wheelR * 1.15, clearance + 0.09);
    fShape.absarc(frontAxleZ, wheelR, wheelR * 1.16, Math.PI, 0, true);
    fShape.lineTo(halfL - 0.1, clearance + 0.09);
    fShape.quadraticCurveTo(halfL + 0.02, hoodH * 0.66, halfL - 0.22, hoodH * 0.96);
    fShape.quadraticCurveTo(frontAxleZ, beltY + 0.03, doorFrontZ, beltY);
    fShape.closePath();

    const fGeo = extrudeCenteredX(fShape, fenderW, 0.06, 3, 12);
    const fMesh = new THREE.Mesh(fGeo, bodyPaintMat);
    fMesh.position.x = side * (halfW - fenderW * 0.56);
    fMesh.castShadow = true;
    fMesh.receiveShadow = true;
    bodyChassisGroup.add(fMesh);

    const rShape = new THREE.Shape();
    rShape.moveTo(-halfL + 0.08, clearance + 0.12);
    rShape.lineTo(rearAxleZ - wheelR * 1.18, clearance + 0.1);
    rShape.absarc(rearAxleZ, wheelR, wheelR * 1.16, Math.PI, 0, true);
    rShape.lineTo(doorRearZ, clearance + 0.09);
    rShape.lineTo(doorRearZ, beltY);
    rShape.quadraticCurveTo(rearAxleZ, beltY + (isHyper ? 0.12 : 0.04), -halfL + 0.12, trunkH);
    rShape.quadraticCurveTo(-halfL - 0.02, (clearance + trunkH) * 0.55, -halfL + 0.08, clearance + 0.12);

    const rGeo = extrudeCenteredX(rShape, fenderW + (isHyper ? 0.04 : 0), 0.06, 3, 12);
    const rMesh = new THREE.Mesh(rGeo, bodyPaintMat);
    rMesh.position.x = side * (halfW - fenderW * 0.55);
    rMesh.castShadow = true;
    rMesh.receiveShadow = true;
    bodyChassisGroup.add(rMesh);
  }

  const rearCenterShape = new THREE.Shape();
  rearCenterShape.moveTo(-halfL + 0.08, clearance + 0.14);
  rearCenterShape.lineTo(doorRearZ, clearance + 0.14);
  rearCenterShape.lineTo(doorRearZ, beltY * 0.86);
  rearCenterShape.lineTo(-halfL + 0.12, trunkH);
  rearCenterShape.lineTo(-halfL + 0.04, clearance + 0.34);
  rearCenterShape.closePath();

  const rearCenter = new THREE.Mesh(extrudeCenteredX(rearCenterShape, W * 0.68, 0.055, 3, 10), bodyPaintMat);
  rearCenter.castShadow = true;
  rearCenter.receiveShadow = true;
  bodyChassisGroup.add(rearCenter);

  // Front & Rear 3D Brand Emblems
  const frontEmblem = build3DEmblem(car, chromeMat, accentRedMat, darkTrimMat);
  frontEmblem.position.set(0, hoodH * 0.78, halfL - 0.05);
  frontEmblem.rotation.x = -0.35;
  bodyChassisGroup.add(frontEmblem);

  const rearEmblem = build3DEmblem(car, chromeMat, accentRedMat, darkTrimMat);
  rearEmblem.position.set(0, trunkH - 0.12, -halfL + 0.04);
  rearEmblem.rotation.y = Math.PI;
  bodyChassisGroup.add(rearEmblem);

  // 3. Articulated Hood (`hoodPivot`) + Engine Bay
  const engineBayGroup = new THREE.Group();
  const bayZ = car.midEngine ? -halfL * 0.52 : (windBaseZ + halfL) * 0.5;
  const bayY = hoodH * 0.72;
  engineBayGroup.position.set(0, bayY, bayZ);
  bodyChassisGroup.add(engineBayGroup);

  const bayCavity = new THREE.Mesh(new THREE.BoxGeometry(W * 0.58, 0.18, 0.72), darkTrimMat);
  bayCavity.position.y = -0.05;
  engineBayGroup.add(bayCavity);

  if (car.engineType === 'ev') {
    const evCover = new THREE.Mesh(new THREE.BoxGeometry(W * 0.44, 0.12, 0.54), carbonMat);
    evCover.position.y = 0.05;
    engineBayGroup.add(evCover);
    const hvBadge = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.02, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x00d2ff, emissive: 0x0099dd, emissiveIntensity: 1.5 })
    );
    hvBadge.position.y = 0.12;
    engineBayGroup.add(hvBadge);
  } else {
    const plenum = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.52), carbonMat);
    plenum.position.y = 0.07;
    engineBayGroup.add(plenum);

    for (const side of [-1, 1]) {
      const valveCover = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.5), accentRedMat);
      valveCover.position.set(side * 0.21, 0.05, 0);
      valveCover.rotation.z = side * -0.25;
      engineBayGroup.add(valveCover);

      if (car.turbo) {
        const snail = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.025, 8, 14), brushedAlumMat);
        snail.position.set(side * 0.24, 0.06, 0.26);
        engineBayGroup.add(snail);
      }
    }
    const strutBrace = new THREE.Mesh(new THREE.BoxGeometry(W * 0.62, 0.025, 0.04), brushedAlumMat);
    strutBrace.position.set(0, 0.16, -0.1);
    engineBayGroup.add(strutBrace);
  }

  const hoodPivot = new THREE.Group();
  const hoodHingeZ = windBaseZ - 0.02;
  const hoodLen = halfL - 0.12 - hoodHingeZ;
  hoodPivot.position.set(0, hoodH * 0.94, hoodHingeZ);
  bodyChassisGroup.add(hoodPivot);

  const hoodShape = new THREE.Shape();
  hoodShape.moveTo(0, 0);
  hoodShape.quadraticCurveTo(hoodLen * 0.52, 0.04, hoodLen, -hoodH * 0.22);
  hoodShape.lineTo(hoodLen, -hoodH * 0.27);
  hoodShape.quadraticCurveTo(hoodLen * 0.52, -0.01, 0, -0.05);
  hoodShape.closePath();

  const hoodMesh = new THREE.Mesh(extrudeCenteredX(hoodShape, W * 0.66, 0.035, 3, 10), bodyPaintMat);
  hoodMesh.castShadow = true;
  hoodMesh.receiveShadow = true;
  hoodMesh.userData = { interactiveAction: 'toggle-hood', label: 'Капот (Открыть / Закрыть)' };
  hoodPivot.add(hoodMesh);

  const hoodVent = new THREE.Mesh(new THREE.BoxGeometry(W * 0.26, 0.025, hoodLen * 0.34), carbonMat);
  hoodVent.position.set(0, 0.01, hoodLen * 0.45);
  hoodVent.rotation.x = 0.16;
  hoodPivot.add(hoodVent);

  // 4. Greenhouse: Pillars, Roof, Glass, Wipers with Rubber Blades
  const roofGroup = new THREE.Group();
  bodyChassisGroup.add(roofGroup);

  const pillarW = 0.055;
  const roofHalfW = W * 0.37;
  const makeBeam = (p1, p2, radius, mat) => {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(radius, radius, len), mat);
    mesh.position.copy(p1).addScaledVector(dir, 0.5);
    mesh.lookAt(p2);
    mesh.castShadow = true;
    return mesh;
  };

  for (const side of [-1, 1]) {
    roofGroup.add(
      makeBeam(
        new THREE.Vector3(side * (halfW - 0.12), beltY, windBaseZ),
        new THREE.Vector3(side * roofHalfW, roofY - 0.02, roofStartZ),
        pillarW,
        darkTrimMat
      )
    );
    roofGroup.add(
      makeBeam(
        new THREE.Vector3(side * roofHalfW, roofY - 0.02, roofEndZ),
        new THREE.Vector3(side * (halfW - 0.14), trunkH, rearGlassEndZ),
        pillarW * 1.4,
        bodyPaintMat
      )
    );
    roofGroup.add(
      makeBeam(
        new THREE.Vector3(side * roofHalfW, roofY - 0.015, roofStartZ),
        new THREE.Vector3(side * roofHalfW, roofY - 0.015, roofEndZ),
        pillarW * 1.2,
        bodyPaintMat
      )
    );
  }

  const roofShape = new THREE.Shape();
  roofShape.moveTo(roofEndZ, roofY - 0.03);
  roofShape.quadraticCurveTo((roofStartZ + roofEndZ) * 0.5, roofY + 0.035, roofStartZ, roofY - 0.03);
  roofShape.lineTo(roofStartZ, roofY - 0.065);
  roofShape.quadraticCurveTo((roofStartZ + roofEndZ) * 0.5, roofY, roofEndZ, roofY - 0.065);
  roofShape.closePath();
  const roofPanel = new THREE.Mesh(
    extrudeCenteredX(roofShape, roofHalfW * 2.02, 0.03, 2, 10),
    isHyper ? carbonMat : bodyPaintMat
  );
  roofPanel.castShadow = true;
  roofGroup.add(roofPanel);

  const wsVec = new THREE.Vector3(0, roofY - 0.02 - beltY, roofStartZ - windBaseZ);
  const wsLen = Math.hypot(wsVec.y, wsVec.z);
  const wsMesh = new THREE.Mesh(new THREE.BoxGeometry(W * 0.76, 0.018, wsLen), glassMat);
  wsMesh.position.set(0, (beltY + roofY - 0.02) * 0.5, (windBaseZ + roofStartZ) * 0.5);
  wsMesh.rotation.x = Math.atan2(wsVec.y, -wsVec.z);
  roofGroup.add(wsMesh);

  const rwVec = new THREE.Vector3(0, trunkH - (roofY - 0.02), rearGlassEndZ - roofEndZ);
  const rwLen = Math.hypot(rwVec.y, rwVec.z);
  const rwMesh = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.018, rwLen), glassMat);
  rwMesh.position.set(0, (trunkH + roofY - 0.02) * 0.5, (roofEndZ + rearGlassEndZ) * 0.5);
  rwMesh.rotation.x = Math.atan2(-rwVec.y, -rwVec.z);
  roofGroup.add(rwMesh);

  // Detailed Windshield Wipers (Arm + Aerodynamic Blade)
  const wipersGroup = new THREE.Group();
  const wiperPivots = [];
  for (const offsetX of [-0.28, 0.14]) {
    const wp = new THREE.Group();
    wp.position.set(offsetX, beltY + 0.03, windBaseZ - 0.02);
    wp.rotation.x = -0.75;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.012, 0.016), brushedAlumMat);
    arm.position.set(0.11, 0.02, 0);
    wp.add(arm);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.01, 0.024), darkTrimMat);
    blade.position.set(0.32, 0.018, 0.004);
    wp.add(blade);
    wipersGroup.add(wp);
    wiperPivots.push(wp);
  }
  roofGroup.add(wipersGroup);

  // 5. Articulated Doors with Recessed Handles, Side Mirrors + Turn Signal Repeaters, LED Trim
  const createDoor = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * (halfW - 0.04), clearance + 0.08, doorFrontZ);
    bodyChassisGroup.add(pivot);

    const doorH = beltY - (clearance + 0.08);
    const doorSkin = new THREE.Mesh(new THREE.BoxGeometry(0.085, doorH, doorLen), bodyPaintMat);
    doorSkin.position.set(0, doorH * 0.5, -doorLen * 0.5);
    doorSkin.castShadow = true;
    doorSkin.receiveShadow = true;
    doorSkin.userData = {
      interactiveAction: side > 0 ? 'toggle-door-left' : 'toggle-door-right',
      label: side > 0 ? 'Левая дверь' : 'Правая дверь'
    };
    pivot.add(doorSkin);

    const doorTrim = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.07, doorLen * 0.86), isHyper ? carbonMat : bodyPaintMat);
    doorTrim.position.set(side * 0.04, doorH * 0.42, -doorLen * 0.5);
    pivot.add(doorTrim);

    // Recessed Door Handle Pocket + Sculpted Handle
    const handlePocket = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.048, 0.16), darkTrimMat);
    handlePocket.position.set(side * 0.04, doorH * 0.81, -doorLen * 0.78);
    pivot.add(handlePocket);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.022, 0.14), chromeMat);
    handle.position.set(side * 0.052, doorH * 0.81, -doorLen * 0.78);
    pivot.add(handle);

    // Inner leather door card + LED ambient accent strip
    const innerCard = new THREE.Mesh(new THREE.BoxGeometry(0.03, doorH * 0.86, doorLen * 0.92), leatherMat);
    innerCard.position.set(-side * 0.04, doorH * 0.5, -doorLen * 0.5);
    pivot.add(innerCard);

    const doorLed = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.009, doorLen * 0.72), ambientLedMat);
    doorLed.position.set(-side * 0.058, doorH * 0.72, -doorLen * 0.48);
    pivot.add(doorLed);

    const armrest = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, doorLen * 0.6), leatherMat);
    armrest.position.set(-side * 0.075, doorH * 0.56, -doorLen * 0.52);
    pivot.add(armrest);

    const windowSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.015, 0.06), brushedAlumMat);
    windowSwitch.position.set(-side * 0.075, doorH * 0.595, -doorLen * 0.36);
    windowSwitch.userData = { interactiveAction: 'toggle-windows', label: 'Стеклоподъёмники' };
    pivot.add(windowSwitch);

    // Aerodynamic Side Mirror + Turn Signal Repeater
    const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.05), darkTrimMat);
    mirrorArm.position.set(side * 0.09, doorH + 0.03, -0.14);
    pivot.add(mirrorArm);

    const mirrorCap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.09), isHyper ? carbonMat : bodyPaintMat);
    mirrorCap.position.set(side * 0.16, doorH + 0.06, -0.17);
    mirrorCap.castShadow = true;
    pivot.add(mirrorCap);

    const mirrorRepeater = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.012, 0.02),
      side > 0 ? turnLeftMat : turnRightMat
    );
    mirrorRepeater.position.set(side * 0.165, doorH + 0.058, -0.123);
    pivot.add(mirrorRepeater);

    const mirrorGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.065), chromeMat);
    mirrorGlass.position.set(side * 0.16, doorH + 0.06, -0.218);
    mirrorGlass.rotation.y = Math.PI;
    pivot.add(mirrorGlass);

    // Movable Side Window Glass
    const winH = roofY - beltY - 0.05;
    const winMesh = new THREE.Mesh(new THREE.BoxGeometry(0.014, winH, doorLen * 0.88), glassMat);
    winMesh.position.set(-side * 0.015, doorH + winH * 0.46, -doorLen * 0.52);
    pivot.add(winMesh);

    return { pivot, doorSkin, windowSwitch, winMesh, baseWinY: doorH + winH * 0.46, winDropDist: winH * 0.88 };
  };

  const doorLeft = createDoor(1);
  const doorRight = createDoor(-1);

  // 6. Brand Grille + Volumetric Intakes + Multi-Layer LED Headlights (emissiveIntensity: 3.0)
  const grille = buildBrandGrille(car, chromeMat, darkTrimMat, carbonMat, accentRedMat);
  grille.position.set(0, clearance + (isSuv ? 0.44 : 0.25), halfL - 0.02);
  bodyChassisGroup.add(grille);

  const headlightBeams = [];
  const headCenterY = clearance + (isSuv ? 0.62 : isHyper ? 0.4 : 0.46);
  for (const side of [-1, 1]) {
    const hlGroup = new THREE.Group();
    hlGroup.position.set(side * (halfW * 0.72), headCenterY, halfL - 0.14);
    hlGroup.rotation.y = side * 0.14;
    bodyChassisGroup.add(hlGroup);

    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.115, 0.18), darkTrimMat);
    hlGroup.add(housing);

    // Dual Bi-LED Projector Lenses with Chrome Shrouds
    for (const lx of [-0.062, 0.052]) {
      const shroud = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.006, 6, 16), chromeMat);
      shroud.position.set(lx, 0.008, 0.072);
      hlGroup.add(shroud);

      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), drlMat);
      lens.position.set(lx, 0.008, 0.064);
      hlGroup.add(lens);
    }

    // L-Shaped Bright LED DRL Light Guide
    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.018, 0.16), drlMat);
    drl.position.set(0, -0.042, 0.024);
    hlGroup.add(drl);

    const sig = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.015, 0.16), side > 0 ? turnLeftMat : turnRightMat);
    sig.position.set(0, 0.045, 0.022);
    hlGroup.add(sig);

    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.305, 0.122, 0.19), glassMat);
    cover.position.z = 0.016;
    hlGroup.add(cover);

    const spot = new THREE.SpotLight(0xebf6ff, 0, 18, Math.PI * 0.24, 0.55, 1.4);
    spot.position.set(side * (halfW * 0.72), headCenterY, halfL);
    const target = new THREE.Object3D();
    target.position.set(side * (halfW * 0.6), 0.1, halfL + 10);
    bodyChassisGroup.add(target);
    spot.target = target;
    bodyChassisGroup.add(spot);
    headlightBeams.push(spot);
  }

  // 7. 3D OLED Taillights + Titanium Burnt Exhaust Tips + Exhaust Flames
  const tailY = clearance + (isSuv ? 0.68 : isHyper ? 0.52 : 0.56);
  for (const side of [-1, 1]) {
    const tlGroup = new THREE.Group();
    tlGroup.position.set(side * (halfW * 0.7), tailY, -halfL + 0.07);
    bodyChassisGroup.add(tlGroup);

    const tlHousing = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.08), darkTrimMat);
    tlGroup.add(tlHousing);

    const tlBar = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.042, 0.09), tailEmissiveMat);
    tlBar.position.y = 0.012;
    tlGroup.add(tlBar);

    const tlSig = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.092), side > 0 ? turnLeftMat : turnRightMat);
    tlSig.position.set(side * 0.04, -0.025, 0);
    tlGroup.add(tlSig);

    const tlRev = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.092), reverseLightMat);
    tlRev.position.set(-side * 0.1, -0.025, 0);
    tlGroup.add(tlRev);
  }

  if (isHyper || isSuv || car.year >= 2020) {
    const centerBar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.5, 0.022, 0.04), tailEmissiveMat);
    centerBar.position.set(0, tailY + 0.01, -halfL + 0.045);
    bodyChassisGroup.add(centerBar);
  }

  const exhaustFlames = [];
  if (car.exhaustCount > 0) {
    const tipPositions = [];
    if (car.exhaustCount === 1) {
      tipPositions.push(0);
    } else if (car.exhaustCount === 2) {
      tipPositions.push(-W * 0.28, W * 0.28);
    } else if (car.exhaustCount === 3) {
      tipPositions.push(-0.075, 0, 0.075);
    } else {
      tipPositions.push(-W * 0.34, -W * 0.26, W * 0.26, W * 0.34);
    }

    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xff8a1f,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    for (const exX of tipPositions) {
      const tipOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.14, 14), chromeMat);
      tipOuter.rotation.x = Math.PI / 2;
      tipOuter.position.set(exX, clearance + 0.09, -halfL + 0.02);
      bodyChassisGroup.add(tipOuter);

      // Burnt blue titanium exhaust lip ring
      const tiTip = new THREE.Mesh(new THREE.CylinderGeometry(0.0455, 0.0455, 0.045, 14, 1, true), titaniumMat);
      tiTip.rotation.x = Math.PI / 2;
      tiTip.position.set(exX, clearance + 0.09, -halfL - 0.032);
      bodyChassisGroup.add(tiTip);

      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.145, 12), darkTrimMat);
      core.rotation.x = Math.PI / 2;
      core.position.set(exX, clearance + 0.09, -halfL + 0.018);
      bodyChassisGroup.add(core);

      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.44, 10), flameMat.clone());
      flame.rotation.x = -Math.PI / 2;
      flame.position.set(exX, clearance + 0.09, -halfL - 0.23);
      flame.visible = false;
      bodyChassisGroup.add(flame);
      exhaustFlames.push(flame);
    }
  }

  const underglowPlane = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.9, L * 0.85), underglowMat);
  underglowPlane.rotation.x = -Math.PI / 2;
  underglowPlane.position.y = clearance - 0.01;
  bodyChassisGroup.add(underglowPlane);

  // 8. Spoiler System
  const spoilerGroup = new THREE.Group();
  spoilerGroup.position.set(0, trunkH + 0.01, -halfL + 0.16);
  bodyChassisGroup.add(spoilerGroup);

  const spoilerMeshes = {};
  const lipMesh = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.045, 0.1), carbonMat);
  lipMesh.position.set(0, 0.01, -0.02);
  lipMesh.rotation.x = -0.35;
  spoilerGroup.add(lipMesh);
  spoilerMeshes.lip = lipMesh;

  const duckMesh = new THREE.Mesh(new THREE.BoxGeometry(W * 0.8, 0.11, 0.16), bodyPaintMat);
  duckMesh.position.set(0, 0.04, -0.04);
  duckMesh.rotation.x = -0.45;
  spoilerGroup.add(duckMesh);
  spoilerMeshes.ducktail = duckMesh;

  const gtGroup = new THREE.Group();
  const blade = new THREE.Mesh(new THREE.BoxGeometry(W * 0.94, 0.032, 0.24), carbonMat);
  blade.position.set(0, 0.22, -0.05);
  blade.rotation.x = -0.14;
  blade.castShadow = true;
  gtGroup.add(blade);
  for (const side of [-1, 1]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.23, 0.11), brushedAlumMat);
    strut.position.set(side * (W * 0.24), 0.11, -0.02);
    strut.rotation.x = -0.18;
    gtGroup.add(strut);
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.12, 0.28), carbonMat);
    endplate.position.set(side * (W * 0.475), 0.22, -0.05);
    gtGroup.add(endplate);
  }
  spoilerGroup.add(gtGroup);
  spoilerMeshes.gt = gtGroup;

  const setSpoilerStyle = (style) => {
    spoilerMeshes.lip.visible = style === 'lip';
    spoilerMeshes.ducktail.visible = style === 'ducktail';
    spoilerMeshes.gt.visible = style === 'gt';
  };
  setSpoilerStyle(car.spoiler);

  // 9. Detailed 3D Cockpit with Contour LED Dash Lighting, Illuminated Gauges & Stitched Seats
  const interiorGroup = new THREE.Group();
  bodyChassisGroup.add(interiorGroup);

  const driverX = W * 0.21;
  const floorY = clearance + 0.08;
  const dashZ = windBaseZ - 0.16;
  const dashY = beltY - 0.05;

  const tunnel = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, doorLen * 1.05), carbonMat);
  tunnel.position.set(0, floorY + 0.13, (doorFrontZ + doorRearZ) * 0.5);
  interiorGroup.add(tunnel);

  // Console Contour Ambient LED Strips
  for (const side of [-1, 1]) {
    const consoleLed = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, doorLen * 0.72), ambientLedMat);
    consoleLed.position.set(side * 0.132, floorY + 0.265, (doorFrontZ + doorRearZ) * 0.5);
    interiorGroup.add(consoleLed);
  }

  const dashMain = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.26, 0.44), leatherMat);
  dashMain.position.set(0, dashY - 0.1, dashZ);
  interiorGroup.add(dashMain);

  const dashTrim = new THREE.Mesh(new THREE.BoxGeometry(W * 0.74, 0.055, 0.46), carbonMat);
  dashTrim.position.set(0, dashY - 0.02, dashZ - 0.01);
  interiorGroup.add(dashTrim);

  // Dashboard Contour Ambient LED Strip
  const dashLedStrip = new THREE.Mesh(new THREE.BoxGeometry(W * 0.73, 0.011, 0.012), ambientLedMat);
  dashLedStrip.position.set(0, dashY - 0.048, dashZ - 0.236);
  interiorGroup.add(dashLedStrip);

  const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.17, 0.26), leatherMat);
  cowl.position.set(driverX, dashY + 0.07, dashZ - 0.04);
  interiorGroup.add(cowl);

  // Backlit 3D Instrument Cluster (Emissive Dials + Glowing Needles for UnrealBloomPass!)
  const makeGauge = (tex, xOffset) => {
    const gGroup = new THREE.Group();
    gGroup.position.set(driverX + xOffset, dashY + 0.075, dashZ - 0.168);
    gGroup.rotation.y = Math.PI;

    const face = new THREE.Mesh(
      new THREE.CircleGeometry(0.082, 24),
      new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: 0xffffff,
        emissiveIntensity: 1.35,
        roughness: 0.4
      })
    );
    gGroup.add(face);

    const needlePivot = new THREE.Group();
    needlePivot.position.z = 0.004;
    const needle = new THREE.Mesh(
      new THREE.BoxGeometry(0.006, 0.065, 0.004),
      new THREE.MeshStandardMaterial({
        color: 0xff2a3c,
        emissive: 0xff2a3c,
        emissiveIntensity: 2.8
      })
    );
    needle.position.y = 0.028;
    needlePivot.add(needle);

    const centerPin = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.008, 12), brushedAlumMat);
    centerPin.rotation.x = Math.PI / 2;
    needlePivot.add(centerPin);

    gGroup.add(needlePivot);
    interiorGroup.add(gGroup);
    return needlePivot;
  };

  const speedoNeedlePivot = makeGauge(gauges.speedoMap, 0.095);
  const tachoNeedlePivot = makeGauge(gauges.tachoMap, -0.095);

  const steeringCol = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.052, 0.34, 14), darkTrimMat);
  steeringCol.rotation.x = Math.PI / 2 - 0.22;
  steeringCol.position.set(driverX, dashY - 0.02, dashZ - 0.22);
  interiorGroup.add(steeringCol);

  const steeringWheelPivot = new THREE.Group();
  steeringWheelPivot.position.set(driverX, dashY + 0.015, dashZ - 0.36);
  steeringWheelPivot.rotation.x = -0.22;
  interiorGroup.add(steeringWheelPivot);

  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.021, 10, 24), leatherMat);
  wheelRim.userData = { interactiveAction: 'honk-horn', label: 'Спортивный руль (Клаксон)' };
  steeringWheelPivot.add(wheelRim);

  const topMarker = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.0225, 8, 8, 0.24), accentRedMat);
  topMarker.rotation.z = Math.PI * 0.5 - 0.12;
  steeringWheelPivot.add(topMarker);

  const swHub = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.062, 0.045, 16), leatherMat);
  swHub.rotation.x = Math.PI / 2;
  swHub.userData = { interactiveAction: 'honk-horn', label: 'Клаксон (Сигнал)' };
  steeringWheelPivot.add(swHub);

  const swCross = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.036, 0.022), brushedAlumMat);
  steeringWheelPivot.add(swCross);
  const swBottom = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.15, 0.022), carbonMat);
  swBottom.position.y = -0.075;
  steeringWheelPivot.add(swBottom);

  for (const side of [-1, 1]) {
    const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.11, 0.01), carbonMat);
    paddle.position.set(side * 0.12, 0.02, 0.032);
    steeringWheelPivot.add(paddle);
  }

  const screenBezel = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.03), brushedAlumMat);
  screenBezel.position.set(0, dashY + 0.04, dashZ - 0.22);
  screenBezel.rotation.x = -0.15;
  interiorGroup.add(screenBezel);

  const screenPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.315, 0.155),
    new THREE.MeshBasicMaterial({ map: infotainment.texture })
  );
  screenPanel.position.set(0, dashY + 0.04, dashZ - 0.237);
  screenPanel.rotation.y = Math.PI;
  screenPanel.rotation.x = 0.15;
  screenPanel.userData = { interactiveAction: 'cycle-screen', label: 'Мультимедиа APEX OS' };
  interiorGroup.add(screenPanel);

  const startBase = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.02, 16), brushedAlumMat);
  startBase.position.set(0.06, floorY + 0.28, dashZ - 0.29);
  interiorGroup.add(startBase);

  const engineButtonMat = new THREE.MeshStandardMaterial({
    color: 0xcc1122,
    emissive: 0xff1e30,
    emissiveIntensity: 2.2,
    roughness: 0.25,
    metalness: 0.4
  });
  const engineButtonMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.026, 16), engineButtonMat);
  engineButtonMesh.position.set(0.06, floorY + 0.285, dashZ - 0.29);
  engineButtonMesh.userData = { interactiveAction: 'toggle-engine', label: 'START / STOP ENGINE' };
  interiorGroup.add(engineButtonMesh);

  const shifterBase = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.2), brushedAlumMat);
  shifterBase.position.set(-0.02, floorY + 0.275, dashZ - 0.42);
  interiorGroup.add(shifterBase);

  const shifterPivot = new THREE.Group();
  shifterPivot.position.set(-0.02, floorY + 0.28, dashZ - 0.42);
  interiorGroup.add(shifterPivot);

  const shifterStem = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.13, 10), chromeMat);
  shifterStem.position.y = 0.065;
  shifterPivot.add(shifterStem);

  const shifterKnob = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), leatherMat);
  shifterKnob.position.y = 0.13;
  shifterKnob.userData = { interactiveAction: 'cycle-gear', label: 'Селектор КПП (P / R / N / D)' };
  shifterPivot.add(shifterKnob);

  const handbrakePivot = new THREE.Group();
  handbrakePivot.position.set(0.08, floorY + 0.26, dashZ - 0.56);
  interiorGroup.add(handbrakePivot);

  const hbArm = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.035, 0.22), leatherMat);
  hbArm.position.set(0, 0.02, 0.09);
  hbArm.userData = { interactiveAction: 'toggle-handbrake', label: 'Стояночный тормоз (Ручник)' };
  handbrakePivot.add(hbArm);

  const brakePedalPivot = new THREE.Group();
  brakePedalPivot.position.set(driverX - 0.02, floorY + 0.24, dashZ - 0.06);
  interiorGroup.add(brakePedalPivot);
  const brakePad = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.065, 0.015), brushedAlumMat);
  brakePad.position.set(0, -0.13, -0.05);
  brakePad.rotation.x = 0.35;
  brakePedalPivot.add(brakePad);

  const gasPedalPivot = new THREE.Group();
  gasPedalPivot.position.set(driverX - 0.13, floorY + 0.24, dashZ - 0.04);
  interiorGroup.add(gasPedalPivot);
  const gasPad = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.11, 0.015), brushedAlumMat);
  gasPad.position.set(0, -0.14, -0.05);
  gasPad.rotation.x = 0.45;
  gasPedalPivot.add(gasPad);

  // Sport Bucket Seats with Quilted Perforated Leather & Sculpted Stitch Piping
  const seatZ = dashZ - 0.72;
  for (const side of [-1, 1]) {
    const sx = side * driverX;
    const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.48), leatherMat);
    seatBase.position.set(sx, floorY + 0.14, seatZ);
    interiorGroup.add(seatBase);

    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.58, 0.11), leatherMat);
    seatBack.position.set(sx, floorY + 0.44, seatZ - 0.22);
    seatBack.rotation.x = -0.22;
    interiorGroup.add(seatBack);

    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.09), leatherMat);
    headrest.position.set(sx, floorY + 0.77, seatZ - 0.29);
    headrest.rotation.x = -0.1;
    interiorGroup.add(headrest);

    // Relief Stitch Piping Ribs along Seat Cushion & Backrest
    for (const bSide of [-1, 1]) {
      const bolster = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.14), leatherMat);
      bolster.position.set(sx + bSide * 0.21, floorY + 0.42, seatZ - 0.17);
      bolster.rotation.x = -0.22;
      interiorGroup.add(bolster);

      const backPiping = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.5, 0.018), stitchAccentMat);
      backPiping.position.set(sx + bSide * 0.14, floorY + 0.44, seatZ - 0.16);
      backPiping.rotation.x = -0.22;
      interiorGroup.add(backPiping);

      const basePiping = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.018, 0.42), stitchAccentMat);
      basePiping.position.set(sx + bSide * 0.14, floorY + 0.198, seatZ);
      interiorGroup.add(basePiping);
    }

    const shoulderBadge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.02), stitchAccentMat);
    shoulderBadge.position.set(sx, floorY + 0.75, seatZ - 0.244);
    shoulderBadge.rotation.x = -0.1;
    interiorGroup.add(shoulderBadge);
  }

  const rearViewMirror = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.03), darkTrimMat);
  rearViewMirror.position.set(0, roofY - 0.15, roofStartZ - 0.08);
  interiorGroup.add(rearViewMirror);

  const lightStalk = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.12, 8), darkTrimMat);
  lightStalk.rotation.z = Math.PI / 2;
  lightStalk.position.set(driverX + 0.1, dashY - 0.01, dashZ - 0.28);
  lightStalk.userData = { interactiveAction: 'toggle-lights', label: 'Подрулевой переключатель света' };
  interiorGroup.add(lightStalk);

  // 10. Wheels, Tires, Perforated Discs & Painted Calipers
  const wheelsGroup = new THREE.Group();
  root.add(wheelsGroup);

  const tireWidth = isSuv ? 0.285 : isHyper ? 0.315 : 0.255;
  const rimRadius = wheelR * 0.68;
  const tireGeo = createLatheTireGeometry(wheelR, tireWidth, rimRadius * 0.94);

  const wheelSlots = [
    { name: 'FL', x: halfW - tireWidth * 0.45, z: frontAxleZ, isFront: true, side: 1 },
    { name: 'FR', x: -(halfW - tireWidth * 0.45), z: frontAxleZ, isFront: true, side: -1 },
    { name: 'RL', x: halfW - tireWidth * 0.45, z: rearAxleZ, isFront: false, side: 1 },
    { name: 'RR', x: -(halfW - tireWidth * 0.45), z: rearAxleZ, isFront: false, side: -1 }
  ];

  const wheelAssemblies = [];
  const rebuildWheelSpokes = (style) => {
    for (const w of wheelAssemblies) {
      if (w.spokesGroup) {
        w.spinGroup.remove(w.spokesGroup);
      }
      const newSpokes = createWheelSpokesGroup(style, rimRadius, tireWidth, rimMat, darkTrimMat, chromeMat, accentRedMat);
      if (w.side < 0) newSpokes.scale.x = -1;
      w.spinGroup.add(newSpokes);
      w.spokesGroup = newSpokes;
    }
  };

  for (const slot of wheelSlots) {
    const steerPivot = new THREE.Group();
    steerPivot.position.set(slot.x, wheelR, slot.z);
    wheelsGroup.add(steerPivot);

    const spinGroup = new THREE.Group();
    steerPivot.add(spinGroup);

    const tireMesh = new THREE.Mesh(tireGeo, tireMat);
    tireMesh.castShadow = true;
    tireMesh.receiveShadow = true;
    spinGroup.add(tireMesh);

    const discGeo = new THREE.CylinderGeometry(rimRadius * 0.78, rimRadius * 0.78, 0.028, 24);
    discGeo.rotateZ(Math.PI / 2);
    const discMesh = new THREE.Mesh(discGeo, discMat);
    discMesh.position.x = slot.side * (tireWidth * 0.14);
    spinGroup.add(discMesh);

    const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.068, rimRadius * 0.46, rimRadius * 0.25), caliperMat);
    caliper.position.set(slot.side * (tireWidth * 0.17), rimRadius * 0.18, slot.isFront ? -rimRadius * 0.56 : rimRadius * 0.56);
    steerPivot.add(caliper);

    const spokesGroup = createWheelSpokesGroup(car.wheelStyle, rimRadius, tireWidth, rimMat, darkTrimMat, chromeMat, accentRedMat);
    if (slot.side < 0) spokesGroup.scale.x = -1;
    spinGroup.add(spokesGroup);

    wheelAssemblies.push({
      ...slot,
      steerPivot,
      spinGroup,
      spokesGroup
    });
  }

  const interactiveMeshes = [
    doorLeft.doorSkin,
    doorRight.doorSkin,
    doorLeft.windowSwitch,
    doorRight.windowSwitch,
    hoodMesh,
    wheelRim,
    swHub,
    screenPanel,
    engineButtonMesh,
    shifterKnob,
    hbArm,
    lightStalk
  ];

  const cockpitSeatAnchor = new THREE.Vector3(driverX, floorY + 0.84, seatZ - 0.05);
  const cockpitLookTarget = new THREE.Vector3(driverX, floorY + 0.72, dashZ + 1.2);
  const gaugeLookTarget = new THREE.Vector3(driverX, dashY + 0.05, dashZ - 0.16);
  const consoleLookTarget = new THREE.Vector3(0.02, dashY - 0.08, dashZ - 0.25);

  function setPaintFinish(finish) {
    if (finish === 'gloss') {
      bodyPaintMat.metalness = 0.38;
      bodyPaintMat.roughness = 0.12;
      bodyPaintMat.clearcoat = 1.0;
      bodyPaintMat.clearcoatRoughness = 0.05;
      bodyPaintMat.iridescence = 0.0;
      bodyPaintMat.envMapIntensity = 2.2;
    } else if (finish === 'metallic') {
      bodyPaintMat.metalness = 0.86;
      bodyPaintMat.roughness = 0.2;
      bodyPaintMat.clearcoat = 1.0;
      bodyPaintMat.clearcoatRoughness = 0.05;
      bodyPaintMat.iridescence = 0.0;
      bodyPaintMat.envMapIntensity = 2.2;
    } else if (finish === 'matte') {
      bodyPaintMat.metalness = 0.34;
      bodyPaintMat.roughness = 0.56;
      bodyPaintMat.clearcoat = 0.12;
      bodyPaintMat.clearcoatRoughness = 0.42;
      bodyPaintMat.iridescence = 0.0;
      bodyPaintMat.envMapIntensity = 1.45;
    } else if (finish === 'chameleon') {
      bodyPaintMat.metalness = 0.82;
      bodyPaintMat.roughness = 0.13;
      bodyPaintMat.clearcoat = 1.0;
      bodyPaintMat.clearcoatRoughness = 0.04;
      bodyPaintMat.iridescence = 1.0;
      bodyPaintMat.iridescenceIOR = 1.65;
      bodyPaintMat.iridescenceThicknessRange = [180, 620];
      bodyPaintMat.envMapIntensity = 2.2;
    }
    bodyPaintMat.needsUpdate = true;
  }

  function setRimFinish(finish) {
    if (finish === 'silver') {
      rimMat.color.set(0xe4e9f2);
      rimMat.metalness = 0.96;
      rimMat.roughness = 0.1;
    } else if (finish === 'gunmetal') {
      rimMat.color.set(0x525d70);
      rimMat.metalness = 0.88;
      rimMat.roughness = 0.24;
    } else if (finish === 'black') {
      rimMat.color.set(0x161920);
      rimMat.metalness = 0.65;
      rimMat.roughness = 0.36;
    } else if (finish === 'gold') {
      rimMat.color.set(0xe2b144);
      rimMat.metalness = 0.92;
      rimMat.roughness = 0.18;
    } else if (finish === 'bronze') {
      rimMat.color.set(0x9a6b42);
      rimMat.metalness = 0.88;
      rimMat.roughness = 0.26;
    } else if (finish === 'carbon') {
      rimMat.color.set(0x232730);
      rimMat.metalness = 0.45;
      rimMat.roughness = 0.3;
    }
  }

  function dispose() {
    gauges.dispose();
    infotainment.dispose();
    root.traverse((obj) => {
      if (obj.isMesh) {
        if (obj.geometry) obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m && typeof m.dispose === 'function') m.dispose();
        }
      }
    });
  }

  return {
    root,
    car,
    gauges,
    infotainment,
    interactiveMeshes,
    cockpitSeatAnchor,
    cockpitLookTarget,
    gaugeLookTarget,
    consoleLookTarget,
    pivots: {
      bodyChassisGroup,
      doorLeft,
      doorRight,
      hoodPivot,
      wiperPivots,
      steeringWheelPivot,
      speedoNeedlePivot,
      tachoNeedlePivot,
      shifterPivot,
      handbrakePivot,
      brakePedalPivot,
      gasPedalPivot,
      wheelAssemblies
    },
    materials: {
      bodyPaintMat,
      caliperMat,
      leatherMat,
      rimMat,
      drlMat,
      tailEmissiveMat,
      turnLeftMat,
      turnRightMat,
      reverseLightMat,
      engineButtonMat,
      underglowMat
    },
    lights: {
      headlightBeams
    },
    exhaustFlames,
    setPaintFinish,
    setRimFinish,
    setSpoilerStyle,
    setWheelStyle: rebuildWheelSpokes,
    dispose
  };
}
