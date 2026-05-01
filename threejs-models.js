import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* =========================================================
   PIPETEST 3D MODEL
========================================================= */
(function initPipeTest() {
    const container = document.getElementById('pipetest-visual');
    const pipetestCanvas = document.getElementById('pipetest-canvas');
    if (!container || !pipetestCanvas) return;

    const ptScene = new THREE.Scene();
    const ptCamera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    ptCamera.position.set(0, 1.5, 4);

    const ptRenderer = new THREE.WebGLRenderer({ canvas: pipetestCanvas, antialias: true, alpha: true });
    ptRenderer.setPixelRatio(window.devicePixelRatio);
    ptRenderer.setSize(container.clientWidth, container.clientHeight);

    ptScene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(5, 8, 5);
    ptScene.add(key);
    const fill = new THREE.DirectionalLight(0x00e5c0, 0.4);
    fill.position.set(-5, 2, -5);
    ptScene.add(fill);

    const loader = new GLTFLoader();
    loader.load('models/model1.glb', (gltf) => {
        ptScene.add(gltf.scene);
    });

    const controls = new OrbitControls(ptCamera, ptRenderer.domElement);
    controls.autoRotate = true;
    controls.enableDamping = true;

    new ResizeObserver(() => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        ptCamera.aspect = w / h;
        ptCamera.updateProjectionMatrix();
        ptRenderer.setSize(w, h);
    }).observe(container);

    function animate() {
        requestAnimationFrame(animate);
        controls.update();
        ptRenderer.render(ptScene, ptCamera);
    }
    animate();
})();

/* =========================================================
   PIPEGUARD 3D MODEL — renders directly in product card
========================================================= */
(function initPipeGuard() {
    const container = document.getElementById('pipeguard-visual');
    const canvas = document.getElementById('pipeguard-canvas');
    if (!container || !canvas) return;

    const pgScene = new THREE.Scene();
    const pgCamera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    pgCamera.position.set(0, 0.1, 1.1);

    const pgRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    pgRenderer.setPixelRatio(window.devicePixelRatio);
    pgRenderer.setSize(container.clientWidth, container.clientHeight);

    pgScene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const pgKey = new THREE.DirectionalLight(0xffffff, 1.2);
    pgKey.position.set(5, 8, 5);
    pgScene.add(pgKey);
    const pgFill = new THREE.DirectionalLight(0x00e5c0, 0.4);
    pgFill.position.set(-5, 2, -5);
    pgScene.add(pgFill);

    const loader = new GLTFLoader();
    loader.load('models/model2.glb', (gltf) => {
        pgScene.add(gltf.scene);
    });

    const pgControls = new OrbitControls(pgCamera, pgRenderer.domElement);
    pgControls.autoRotate = true;
    pgControls.enableDamping = true;

    new ResizeObserver(() => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        pgCamera.aspect = w / h;
        pgCamera.updateProjectionMatrix();
        pgRenderer.setSize(w, h);
    }).observe(container);

    function animate() {
        requestAnimationFrame(animate);
        pgControls.update();
        pgRenderer.render(pgScene, pgCamera);
    }
    animate();
})();