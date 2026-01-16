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
		
		const camera = createCamera();
		camera.position.set(0, 2, 8);

		const cameraPivot = new THREE.Object3D();
		scene.add(cameraPivot);
		cameraPivot.add(camera);

		const followOffset = new THREE.Vector3();

		const renderer = createRenderer();
		container.append(renderer.domElement);
	// Controls & UI
		const controls = createControls(camera, renderer.domElement);
		controls.target.set(0, 0, 0);
		controls.update();

		const stats = createStats();
		container.append(stats.domElement);
		createUI(configObjects, configLights);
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
		loop.updatables.push(controls, stats, grid);
	// Resizer
		const resizer = new Resizer(container, camera, renderer);
	// Outside access
		this.configObjects = configObjects;
		this.configLights = configLights;
		this.cameraPivot = cameraPivot;
		this.controls = controls;
		this.followOffset = followOffset;
		this.scene = scene;
		this.loop = loop;
	}
	async init() {
		const { storm, earth, fire } = await loadElements(this.configObjects);
		this.loop.updatables.push(earth, fire, storm);

		this.followOffset.subVectors(this.cameraPivot.position, storm.position);

		this.cameraPivot.tick = (delta) => {
			const targetPos = new THREE.Vector3().addVectors(
				storm.position,
				this.followOffset
			);
		
			this.cameraPivot.position.lerp(targetPos, 0.1);
		
			this.controls.target.set(
				storm.position.x,
				storm.position.y + 1.5,
				storm.position.z
			);
		
			this.controls.update();
		};
		this.loop.updatables.push(this.cameraPivot);

		const desiredDistance = this.loop.camera.position.distanceTo(storm.position);
		this.controls.minDistance = desiredDistance;
		this.controls.maxDistance = desiredDistance;

		const movement = new KeyboardController(storm, [earth, fire], this.loop.camera);
		this.loop.updatables.push(movement);
		
		this.scene.add(earth, fire, storm);
	}
	render() { renderer.render(scene, camera); }
	start() { this.loop.start(); }
	stop() { this.loop.stop(); }
}

export { World };