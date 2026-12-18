import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const CDN = 'https://unpkg.com/three-globe@2.45.7/example/img';
const EARTH_TEXTURE = `${CDN}/earth-day.jpg`;
const BUMP_TEXTURE = `${CDN}/earth-topology.png`;
const WATER_TEXTURE = `${CDN}/earth-water.png`;

/**
 * Realistic 3D Earth rendered with three.js: textured sphere, soft atmosphere halo and
 * gentle rotation. Rotation stops for users who prefer reduced motion. If WebGL or the
 * texture is unavailable, a shaded CSS sphere is shown instead.
 */
export default function Globe3D({ size = 360 }) {
  const mountRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFallback(true);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(size, size);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    // Far enough back that the full sphere and its atmosphere glow fit in the canvas.
    camera.position.z = 4.2;

    const earth = new THREE.Group();
    scene.add(earth);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    const texture = loader.load(
      EARTH_TEXTURE,
      () => renderer?.render(scene, camera),
      undefined,
      () => setFallback(true),
    );
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const bump = loader.load(BUMP_TEXTURE, () => renderer?.render(scene, camera));
    const water = loader.load(WATER_TEXTURE, () => renderer?.render(scene, camera));

    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(1, 96, 96),
      new THREE.MeshPhongMaterial({
        map: texture,
        bumpMap: bump,
        bumpScale: 0.03,
        specularMap: water,
        specular: new THREE.Color('#303030'),
        shininess: 14,
      }),
    );
    earth.add(globe);

    // Atmosphere: a slightly larger back-facing sphere with additive green glow.
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(1.12, 64, 64),
      new THREE.ShaderMaterial({
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        uniforms: { glow: { value: new THREE.Color('#9fd66b') } },
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          uniform vec3 glow;
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
            gl_FragColor = vec4(glow, 1.0) * intensity * 1.1;
          }`,
      }),
    );
    scene.add(halo);

    scene.add(new THREE.AmbientLight('#ffffff', 1.1));
    const sun = new THREE.DirectionalLight('#fff8ec', 1.9);
    sun.position.set(-3, 1.5, 2.5);
    scene.add(sun);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const tick = () => {
      earth.rotation.y += 0.0023;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };
    if (reduced) {
      renderer.render(scene, camera);
    } else {
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      texture.dispose();
      globe.geometry.dispose();
      globe.material.dispose();
      halo.geometry.dispose();
      halo.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [size]);

  if (fallback) {
    return (
      <div
        role="img"
        aria-label="Planet Earth"
        className="rounded-full shadow-[0_0_80px_rgba(159,214,107,0.55)]"
        style={{
          width: size,
          height: size,
          background:
            'radial-gradient(circle at 35% 30%, #cfe9ff 0%, #4f9ad6 22%, #1d5d8c 55%, #0d2f4a 100%)',
        }}
      />
    );
  }

  return <div ref={mountRef} role="img" aria-label="Rotating 3D globe of Planet Earth" style={{ width: size, height: size }} />;
}
