import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function SceneBackground({ mode }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, mount.clientWidth / mount.clientHeight, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);
    camera.position.z = 8;

    const particles = new THREE.BufferGeometry();
    const count = 900;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: mode === 'dark' ? '#67e8f9' : '#0369a1',
      size: 0.025,
      transparent: true,
      opacity: mode === 'dark' ? 0.8 : 0.45
    });
    const field = new THREE.Points(particles, material);
    scene.add(field);

    const grid = new THREE.GridHelper(18, 34, mode === 'dark' ? '#22d3ee' : '#0ea5e9', mode === 'dark' ? '#1e293b' : '#bae6fd');
    grid.position.y = -3.2;
    grid.rotation.x = Math.PI * 0.08;
    scene.add(grid);

    let frameId;
    const animate = () => {
      field.rotation.y += 0.0018;
      field.rotation.x += 0.0007;
      grid.position.z = Math.sin(Date.now() * 0.001) * 0.2;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      material.dispose();
      particles.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [mode]);

  return <div ref={mountRef} className="absolute inset-0 -z-10" aria-hidden="true" />;
}
