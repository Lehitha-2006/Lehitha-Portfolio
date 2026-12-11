import * as THREE from 'three';

export function buildPottedPlant(potColor = '#EFE6DA', scale = 1, variant = 'bushy') {
  const group = new THREE.Group();
  group.scale.setScalar(scale);

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.1, 0.22, 18),
    new THREE.MeshStandardMaterial({ color: potColor, roughness: 0.55 })
  );
  pot.position.y = 0.11;
  pot.castShadow = true;
  pot.receiveShadow = true;
  group.add(pot);

  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.115, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: '#4A3525', roughness: 0.9 })
  );
  soil.position.y = 0.21;
  group.add(soil);

  if (variant === 'cactus') {
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.065, 0.16, 8, 12),
      new THREE.MeshStandardMaterial({ color: '#678E52', roughness: 0.6 })
    );
    body.position.y = 0.32;
    body.castShadow = true;
    group.add(body);

    const arm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.035, 0.07, 6, 10),
      new THREE.MeshStandardMaterial({ color: '#769E60', roughness: 0.6 })
    );
    arm.position.set(0.07, 0.35, 0);
    arm.rotation.z = -0.5;
    arm.castShadow = true;
    group.add(arm);
  } else {
    for (let idx = 0; idx < 5; idx++) {
      const a = (idx / 5) * Math.PI * 2;
      const leaf = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 10, 10),
        new THREE.MeshStandardMaterial({
          color: idx % 2 === 0 ? '#6A9153' : '#7BA362',
          roughness: 0.6
        })
      );
      leaf.position.set(Math.cos(a) * 0.06, 0.28 + (idx % 2) * 0.04, Math.sin(a) * 0.06);
      leaf.rotation.set(0.4 * Math.sin(a), a, 0.35);
      leaf.castShadow = true;
      group.add(leaf);
    }
  }

  return group;
}

export function buildHangingVineCluster(scale = 1, leafCount = 9) {
  const group = new THREE.Group();
  group.scale.setScalar(scale);

  for (let i = 0; i < leafCount; i++) {
    const angle = (i / leafCount) * Math.PI * 2;
    const radius = 0.08 + (i % 3) * 0.06;
    const length = 0.45 + (i % 4) * 0.22;
    const leaves = Math.max(3, Math.floor(length * 6));
    const hue = i % 2 === 0 ? '#6E9456' : '#587D44';
    const mat = new THREE.MeshStandardMaterial({ color: hue, roughness: 0.65 });

    const strand = new THREE.Group();
    strand.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);

    for (let lIdx = 0; lIdx < leaves; lIdx++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mat);
      leaf.position.set(
        Math.sin(lIdx * 1.3) * 0.04,
        -lIdx * 0.13,
        Math.cos(lIdx * 1.3) * 0.04
      );
      leaf.rotation.set(0.35, lIdx * 1.1, (lIdx % 2 === 0 ? 1 : -1) * 0.45);
      leaf.castShadow = true;
      strand.add(leaf);
    }
    group.add(strand);
  }

  return group;
}