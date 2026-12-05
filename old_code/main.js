import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader';
import { GUI } from 'three/addons/libs/lil-gui.module.min.js';
import WebGL from 'three/addons/capabilities/WebGL.js';
import Stats from 'three/examples/jsm/libs/stats.module';
import { World } from './World/World.js';

var 
	camera, scene, renderer,
	models, material, mixer, clock,
	controls, stats, gui;

const keyEvents = {
	'w': () => {
		models.forEach((model, i) => {
			model.position.z++;
			// model.animations.forEach((clip) => { mixer.clipAction(clip).play(); });
		});
	},
	's': () => { models.position.z--; },
	'a': () => { models.position.x++; },
	'd': () => { models.position.x--; },
}

if (WebGL.isWebGLAvailable()) {
	init();
	animate();
} else {
	const warning = WebGL.getWebGLErrorMessage();
	document.getElementById('container').appendChild(warning);
}

function init() {
	const container = document.querySelector('#scene-container');
	
	// camera
	camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 500);
	camera.position.set(0, 0, 5);
	// scene
	scene = new THREE.Scene();
	scene.add(new THREE.AxesHelper(5));
	// renderer
	renderer = new THREE.WebGLRenderer();
	renderer.setSize(window.innerWidth, window.innerHeight);
	renderer.shadowMap.enabled = true;
	// document.body.appendChild(renderer.domElement);
	
	container.append(renderer.domElement);

	clock = new THREE.Clock();

	letThereBeLight();
	createGrid();
	loadGLTFRes('assets/heavy.glb');

	controls = new OrbitControls(camera, renderer.domElement);
	// controls.minDistance = 20;
	// controls.maxDistance = 20;
	// controls.enableZoom = false;
	controls.enableDamping = true; // inertia
	controls.maxPolarAngle = Math.PI / 2;
	controls.update();

	stats = new Stats();
	// document.body.appendChild(stats.dom);
	container.append(stats.domElement);
	gui = new GUI();
	gui.add(material, 'wireframe');

	window.addEventListener('resize', onWindowResize, false);
	window.addEventListener('keydown', onKeyDown);
}
function letThereBeLight() {
	// const ambientLight = new THREE.AmbientLight(0x404040); // soft white light
	// const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
	// scene.add(ambientLight);
	// scene.add(directionalLight);

	// const pointLight = new THREE.PointLight(0xffffff, 1000);
	// pointLight.position.set(2.5, 7.5, 15);
	// scene.add(pointLight);

	const hemiLight = new THREE.HemisphereLight( 0xffffbb, 0x080820, 10 );
	scene.add( hemiLight );

	console.log("lights up!");
}

function loadGLTFRes(name) {
	const loader = new GLTFLoader();
	const animLoader = new THREE.AnimationLoader();

	Promise.all([
		loader.loadAsync(name),
		loader.loadAsync(name),
		loader.loadAsync(name),
		loader.loadAsync(name),
	]).then((models) => {
		models.forEach((model, i) => {
			model.scene.position.setX(i*5);
			// model.scene.position.setY(i);

			scene.add(model.scene);
			console.log(`model ${i} loaded!`);
			console.log(model);
			
			mixer = new THREE.AnimationMixer(model.scene);
			model.animations.forEach((clip) => { mixer.clipAction(clip).play(); });
		});
	});
	models = scene.getObjectByName('');
	console.log(models);
}
function createGrid() {
	const geometry = new THREE.BufferGeometry();

	const indices = [];

	const vertices = [];
	const normals = [];
	const colors = [];

	const size = 50;
	const segments = 25;

	const halfSize = size / 2;
	const segmentSize = size / segments;

	const _color = new THREE.Color();

	// generate vertices, normals and color data for a simple grid geometry
	for (let i = 0; i <= segments; i++) {
		const y = (i * segmentSize) - halfSize;
		for (let j = 0; j <= segments; j++) {
			const x = (j * segmentSize) - halfSize;

			vertices.push(x, Math.random() * 1, y);
			normals.push(0, 0, 1);

			const r = (x / size) + 0.5;
			const g = (y / size) + 0.5;

			// const r = Math.floor(x / size) + 0.5;
			// const g = Math.floor(y / size) + 0.5;
			
			// const r = -(j%2)*(x / size) + 0.5;
			// const g = -(i%2)*(y / size) + 0.5;

			_color.setRGB(r, g, 1, THREE.SRGBColorSpace);
			colors.push(_color.r, _color.g, _color.b);
		}
	}

	// generate indices (data for element array buffer)
	for (let i = 0; i < segments; i++) {
		for (let j = 0; j < segments; j++) {
			const a = i * (segments + 1) + (j + 1);
			const b = i * (segments + 1) + j;
			const c = (i + 1) * (segments + 1) + j;
			const d = (i + 1) * (segments + 1) + (j + 1);

			// generate two faces (triangles) per iteration
			indices.push(a, b, d); // face one
			indices.push(b, c, d); // face two
		}
	}

	//
	geometry.setIndex(indices);
	geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
	geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
	geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

	material = new THREE.MeshPhongMaterial({
		side: THREE.DoubleSide,
		vertexColors: true
	});

	const mesh = new THREE.Mesh(geometry, material);
	scene.add(mesh);
}

function onWindowResize() {
	camera.aspect = window.innerWidth / window.innerHeight;
	camera.updateProjectionMatrix();
	renderer.setSize(window.innerWidth, window.innerHeight);
	render();
}
function onKeyDown(e) {
	const keyEvent = keyEvents[e.key];
	if (keyEvent) { 
		keyEvent();
		console.log(models.position)
		controls.target.set(...models.position);
		controls.update();
	}
}

function render() { renderer.render(scene, camera); }
function animate() {
	requestAnimationFrame(animate);
	controls.update(); 
	 
	var delta = clock.getDelta();
	if (mixer) mixer.update(delta);

	render();
	stats.update();
}

function main() {
	const container = document.querySelector('#scene-container');
	const world = new World(container);

	world.render();
}

main();
