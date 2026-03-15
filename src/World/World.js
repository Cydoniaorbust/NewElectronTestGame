import * as THREE from 'three';

import { createGrid } from 			'./components/3DObject.js';
import { createCamera } from 		'./components/Camera.js';
import { loadElements } from 		'./components/GLTFLoader.js';
import { letThereBeLight } from 	'./components/Lights.js';
import { createScene } from 		'./components/Scene.js';
import { createStats } from 		'./components/Stats.js';

import { CapsuleCamera } from 		'./systems/CapsuleCamera.js';
import { KeyboardController } from 	'./systems/KeyboardController.js';
import { Loop } from 				'./systems/Loop.js';
import { createRenderer } from 		'./systems/Renderer.js';
import { Resizer } from 			'./systems/Resizer.js';
import { createUI } from 			'./systems/UI.js';

class World {
	constructor(container) {
	// Configuration
		const configObjects = {
			grid: {
				enable: true,
				material: new THREE.MeshPhongMaterial({
					side: THREE.DoubleSide,
					vertexColors: true,
				}),
				// position: new THREE.Vector3(0, 1, 0),
			},
			grunt: {
				castShadow: true,
				scale: new THREE.Vector3(0.01, 0.01, 0.01),
				speed: 0,
				walkingSpeed: 2,
				runningSpeed: 4,
				turnSpeed: 6,
			},
		};
		const configLights = [
			{
				type: 1,
				enable: false,
				color: 0x404040,
				intensity: 10,

				flicker: false,
				stepInDegrees: 6,
				speedOfChange: 20,
			}, // ambient
			{
				type: 2,
				enable: true, 
				color: 0xffffff,
				intensity: 5,
				position: new THREE.Vector3(3, 1.8, 0),

				flicker: false,
				stepInDegrees: 6,
				speedOfChange: 20,
			}, // directional
			{
				type: 3,
				enable: true,
				skyColor: 0xffffbb,
				groundColor: 0x080820,
				intensity: 5,

				flicker: false,
				stepInDegrees: 6,
				speedOfChange: 20,
			}, // hemi
			{
				type: 4,
				enable: false,
				color: 0xffffff,
				intensity: 1,
				distance: 0,
				decay: 2,
				position: new THREE.Vector3(-10, 8, 15),

				flicker: false,
				stepInDegrees: 6,
				speedOfChange: 20,
			}, // point
		];
	// Core setup
		const scene = createScene();
		const camera = createCamera(new THREE.Vector3( 0, 0.5, 3 ));
		const renderer = createRenderer();
		container.append(renderer.domElement);
	// Capsule Camera System
		const capsuleCamera = new CapsuleCamera(camera, renderer);
		scene.add(capsuleCamera.getPivot());
		scene.add(capsuleCamera.getCapsule());
	// UI
		const stats = createStats();
		container.append(stats.domElement);
	// Animation loop
		const loop = new Loop(camera, scene, renderer);
	// Scene content
		const grid = createGrid(configObjects);
		const lightObjects = letThereBeLight(configLights);

		scene.add(grid); 
		for (const light of lightObjects) {
			loop.updatables.push(light);
			scene.add(light);
		}
	// Registering updatables
		loop.updatables.push(stats, grid, capsuleCamera);
		
	// Setup UI after world is ready
		this.setupUI = () => createUI(configObjects, configLights, this);
	// Resizer
		const resizer = new Resizer(container, camera, renderer);
	// Outside access
		this.configObjects = configObjects;
		this.configLights = configLights;
		this.scene = scene;
		this.loop = loop;
		this.capsuleCamera = capsuleCamera;
		this.renderer = renderer;
	}
	async init() {
		const { storm, earth, fire } = await loadElements(this.configObjects);
		this.loop.updatables.push(earth, fire, storm);
		this.scene.add(earth, fire, storm);
	// Movement
		const movement = new KeyboardController(storm, [earth, fire], this.loop.camera);
		this.loop.updatables.push(movement);
	// Camera - Using CapsuleCamera for first-person, so skip CameraFollow
		// const followCam = new CameraFollow(this.controls, storm);
		// this.loop.updatables.push(followCam);
	}
	start() { this.loop.start(); }
	stop() { this.loop.stop(); }
}

export { World };