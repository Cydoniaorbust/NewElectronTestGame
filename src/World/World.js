import * as THREE from 'three';

import {
	createCone,
	createCube,
	createGrid,
	createPlane,
} from 								'./components/3DObject.js';
import { loadElements } from 		'./components/GLTFLoader.js';
import { createCamera } from 		'./components/Camera.js';
import { letThereBeLight } from 	'./components/Lights.js';
import { createScene } from 		'./components/Scene.js';
import { createStats } from 		'./components/Stats.js';

import { CameraFollow } from 		'./systems/CameraFollow.js';
import { KeyboardController } from 	'./systems/KeyboardController.js';
import { Loop } from 				'./systems/Loop.js';
import { createControls } from 		'./systems/OrbitControls.js';
import { createRenderer } from 		'./systems/Renderer.js';
import { Resizer } from 			'./systems/Resizer.js';
import { createUI } from 			'./systems/UI.js';

class World {
	// let model, skeleton, mixer, clock;

	// const crossFadeControls = [];

	// let idleAction, walkAction, runAction;
	// let idleWeight, walkWeight, runWeight;
	// let actions, settings;

	// let singleStepMode = false;
	// let sizeOfNextStep = 0;

	constructor(container) {
	// Configuration
		const configCamera = {
			position: new THREE.Vector3(-10, 8, 15),
			rotate: false,
			speed: 1,
		};
		const configObjects = {
			grid: {
				enable: true,
				material: new THREE.MeshPhongMaterial({
					side: THREE.DoubleSide,
					vertexColors: true,
				}),
				// position: new THREE.Vector3(0, 1, 0),
			},
			cube: {
				enable: false,
				material: new THREE.MeshStandardMaterial({ color: 'white' }),
				position: new THREE.Vector3(0, 2, 0),
				rotate: true,
				speed: .1,
			},
			cone: {
				enable: false,
				material: new THREE.MeshStandardMaterial({ color: 'white' }),
				position: new THREE.Vector3(0, 2, 0),
				rotate: true,
				rotation: new THREE.Vector3(0, 0, 0),
				speed: .1,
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
		const camera = createCamera(configCamera);
		const renderer = createRenderer();
		container.append(renderer.domElement);
	// Controls & UI
		const controls = createControls(camera, renderer.domElement);
		const stats = createStats();
		container.append(stats.domElement);
		createUI(configCamera, configObjects, configLights);
	// Animation loop
		const loop = new Loop(camera, scene, renderer);
	// Input handling
		// const input = new KeyboardController();
		
			/* 
				This option is more concise and straightforward
				it's called arrow function
			*/
		// loop.updatables.push({ tick: (delta) => input.tick(delta, camera) });

		// loop.updatables.push({ tick(delta) { input.tick(delta, camera); } });
	// Scene content
		const grid = createGrid(configObjects);
		// const cone = createCone(configObjects);
		// const cube = createCube(configObjects);
		// const plane = createPlane(configObjects);
		const lightObjects = letThereBeLight(configLights);
	// Adding content to the scene
		scene.add(
			grid,
			// cone,
			// cube,
			// plane,
		); 
		for (const light of lightObjects) {
			loop.updatables.push(light);
			scene.add(light);
		}
	// Registering updatables
		loop.updatables.push(
			camera,
			controls,
			stats,
			grid,
			// cone
			// cube,
			// plane,
		);
	// Resizer
		const resizer = new Resizer(container, camera, renderer);
	// Outside access
		this.configCamera = configCamera;
		this.configObjects = configObjects;
		this.configLights = configLights;
		this.controls = controls;
		this.scene = scene;
		this.loop = loop;
	}
	async init() {
		const { storm, earth, fire } = await loadElements(this.configObjects);
		this.loop.updatables.push(earth, fire, storm);
		
		const followCam = new CameraFollow(this.controls, storm);
		this.loop.updatables.push(followCam);

		const desiredDistance = this.loop.camera.position.distanceTo(storm.position);
		this.controls.minDistance = desiredDistance;
		this.controls.maxDistance = desiredDistance;
		this.controls.target.copy(storm.position);
		this.controls.update();

		const movement = new KeyboardController(storm, [earth, fire], this.loop.camera);
		this.loop.updatables.push(movement);
		
		this.scene.add(earth, fire, storm);
	}
	render() { renderer.render(scene, camera); }
	start() { this.loop.start(); }
	stop() { this.loop.stop(); }
}

export { World };