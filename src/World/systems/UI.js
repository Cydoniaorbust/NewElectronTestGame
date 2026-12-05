import * as THREE from 'three';

import { GUI } from 'three/addons/libs/lil-gui.module.min.js';

function cameraFolder(gui, obj) {
	const camera = gui.addFolder('Camera').close();
		camera.add(obj, 'rotate');
		camera.add(obj, 'speed', -1, 1, 0.01);
}
function gridFolder(gui, obj) {
	const grid = gui.addFolder('Grid').close();
		grid.add(obj, 'enable');
		grid.add(obj.material, 'wireframe');
		// const gridPosition = grid.addFolder('Grid Position');
		// 	gridPosition.add(obj.grid.position, 'x', -5, 5, 0.001).name('X');
		// 	gridPosition.add(obj.grid.position, 'y', -0.5, 0, 0.001).name('Y');
		// 	gridPosition.add(obj.grid.position, 'z', -5, 5, 0.001).name('Z');
}
function lightsFolder(gui, obj) {
	const lights = gui.addFolder('Lights').close();
		for (const light of obj) {
			let lightInstance, lightPosition;
			switch (light.type) {
				case 1:
					lightInstance = lights.addFolder('Ambient Light');
					break;
				case 2:
					lightInstance = lights.addFolder('Directional Light');
					if(light.position) {
						lightPosition = lightInstance.addFolder('Light Position');
							lightPosition.add(light.position, 'x', -20, 20, 0.001).name('X');
							lightPosition.add(light.position, 'y', -20, 20, 0.001).name('Y');
							lightPosition.add(light.position, 'z', -20, 20, 0.001).name('Z');
					}
					break;
				case 3:
					lightInstance = lights.addFolder('Hemisphere Light');
					lightInstance.addColor(light, 'skyColor');
					lightInstance.addColor(light, 'groundColor');
					break;
				case 4:
					lightInstance = lights.addFolder('Point Light');
					lightPosition = lightInstance.addFolder('Light Position');
						lightPosition.add(light.position, 'x', -20, 20, 0.001).name('X');
						lightPosition.add(light.position, 'y', -20, 20, 0.001).name('Y');
						lightPosition.add(light.position, 'z', -20, 20, 0.001).name('Z');
					break;
				case 5:
					lightInstance = lights.addFolder('Rectangular Area Light');
					lightPosition = lightInstance.addFolder('Light Position');
						lightPosition.add(light.position, 'x', -20, 20, 0.001).name('X');
						lightPosition.add(light.position, 'y', -20, 20, 0.001).name('Y');
						lightPosition.add(light.position, 'z', -20, 20, 0.001).name('Z');
					break;
				case 6:
					lightInstance = lights.addFolder('Spot Light');
					lightPosition = lightInstance.addFolder('Light Position');
						lightPosition.add(light.position, 'x', -20, 20, 0.001).name('X');
						lightPosition.add(light.position, 'y', -20, 20, 0.001).name('Y');
						lightPosition.add(light.position, 'z', -20, 20, 0.001).name('Z');
					break;
				default:
			}
			lightInstance.add(light, 'enable');
			lightInstance.add(light, 'intensity', 0, 100, 0.001);
			
			lightInstance.add(light, 'flicker');
			lightInstance.add(light, 'stepInDegrees', 1, 180, 0.1);
			lightInstance.add(light, 'speedOfChange', -100, 100, 0.1);
		}
}
function objectsFolder(gui, obj) {
	const objects = gui.addFolder('Objects').close();
		const cube = objects.addFolder('Cube');
			cube.add(obj.cube, 'enable');
			cube.add(obj.cube.material, 'wireframe');
			cube.add(obj.cube, 'rotate');
			cube.add(obj.cube, 'speed', 0, 10, 0.001);
		const cone = objects.addFolder('Cone');
			cone.add(obj.cone, 'enable');
			cone.add(obj.cone.material, 'wireframe');
			cone.add(obj.cone, 'rotate');
			cone.add(obj.cone, 'speed', 0, 10, 0.001);
			const coneRotation = cone.addFolder('cone Rotation');
				coneRotation.add(obj.cone.rotation, 'x', 1, 360, 0.001).name('X');
				coneRotation.add(obj.cone.rotation, 'y', 1, 360, 0.001).name('Y');
				coneRotation.add(obj.cone.rotation, 'z', 1, 360, 0.001).name('Z');
}
function controlsFolder(gui, world) {
	const controls = gui.addFolder('Controls').close();
	
	const modeConfig = { mode: world.movementController.getMode() };
	controls.add(modeConfig, 'mode', ['capsule', 'model']).onChange((value) => {
		world.movementController.setMode(value);
		world.movementController.requestPointerLock();
	}).name('Movement Mode');
	
	controls.add({
		stop: () => {
			world.stop();
			const startButton = document.getElementById('start');
			if (startButton) {
				startButton.style.display = 'block';
			}
		},
	}, 'stop').name('Stop Animation');
}

function createUI(
	// cameraSettings, 
	objectsSettings, lightSettings, world) {
	const gui = new GUI({ width: 310 });

	// cameraFolder(gui, cameraSettings);
	gridFolder(gui, objectsSettings.grid);
	lightsFolder(gui, lightSettings);
	controlsFolder(gui, world);
	// objectsFolder(gui, obj);
	// characterFolder(gui, obj);
}

export { createUI };

// function characterFolder(gui, obj) {
// 	const character = gui.addFolder('Character').close();

// 	const folder1 = character.addFolder('Visibility');
// 	const folder2 = character.addFolder('Activation/Deactivation');
// 	const folder3 = character.addFolder('Pausing/Stepping');
// 	const folder4 = character.addFolder('Crossfading');
// 	const folder5 = character.addFolder('Blend Weights');
// 	const folder6 = character.addFolder('General Speed');
	
// 	settings = {
// 		'show model': true,
// 		'show skeleton': false,
// 		'deactivate all': deactivateAllActions,
// 		'activate all': activateAllActions,
// 		'pause/continue': pauseContinue,
// 		'make single step': toSingleStepMode,
// 		'modify step size': 0.05,
// 		'from walk to idle': function () {	prepareCrossFade(walkAction, idleAction, 1.0);	},
// 		'from idle to walk': function () {	prepareCrossFade(idleAction, walkAction, 0.5);	},
// 		'from walk to run': function () {	prepareCrossFade(walkAction, runAction, 2.5);	},
// 		'from run to walk': function () {	prepareCrossFade(runAction, walkAction, 5.0);	},
// 		'use default duration': true,
// 		'set custom duration': 3.5,
// 		'modify idle weight': 0.0,
// 		'modify walk weight': 1.0,
// 		'modify run weight': 0.0,
// 		'modify time scale': 1.0
// 	};
// 	folder1.add(settings, 'show model').onChange(showModel);
// 	folder1.add(settings, 'show skeleton').onChange(showSkeleton);
// 	folder2.add(settings, 'deactivate all');
// 	folder2.add(settings, 'activate all');
// 	folder3.add(settings, 'pause/continue');
// 	folder3.add(settings, 'make single step');
// 	folder3.add(settings, 'modify step size', 0.01, 0.1, 0.001);
// 	crossFadeControls.push(folder4.add(settings, 'from walk to idle'));
// 	crossFadeControls.push(folder4.add(settings, 'from idle to walk'));
// 	crossFadeControls.push(folder4.add(settings, 'from walk to run'));
// 	crossFadeControls.push(folder4.add(settings, 'from run to walk'));
// 	folder4.add(settings, 'use default duration');
// 	folder4.add(settings, 'set custom duration', 0, 10, 0.01);
// 	folder5.add(settings, 'modify idle weight', 0.0, 1.0, 0.01).listen().onChange(function (weight) {
// 		setWeight(idleAction, weight);
// 	});
// 	folder5.add(settings, 'modify walk weight', 0.0, 1.0, 0.01).listen().onChange(function (weight) {
// 		setWeight(walkAction, weight);
// 	});
// 	folder5.add(settings, 'modify run weight', 0.0, 1.0, 0.01).listen().onChange(function (weight) {
// 		setWeight(runAction, weight);
// 	});
// 	folder6.add(settings, 'modify time scale', 0.0, 1.5, 0.01).onChange(modifyTimeScale);
// }


// function showModel(visibility) { model.visible = visibility; }
// function showSkeleton(visibility) { skeleton.visible = visibility; }
// function modifyTimeScale(speed) { mixer.timeScale = speed; }
// function deactivateAllActions() { actions.forEach(function (action) { action.stop(); }); }
// function activateAllActions() {
// 	setWeight(idleAction, settings[ 'modify idle weight' ]);
// 	setWeight(walkAction, settings[ 'modify walk weight' ]);
// 	setWeight(runAction, settings[ 'modify run weight' ]);
// 	actions.forEach(function (action) { action.play(); });
// }
// function pauseContinue() {
// 	if (singleStepMode) {
// 		singleStepMode = false;
// 		unPauseAllActions();
// 	} else {
// 		if (idleAction.paused) { unPauseAllActions();
// 		} else { pauseAllActions(); }
// 	}
// }
// function pauseAllActions() { actions.forEach(function (action) { action.paused = true; }); }
// function unPauseAllActions() { actions.forEach(function (action) { action.paused = false; }); }
// function toSingleStepMode() {
// 	unPauseAllActions();
// 	singleStepMode = true;
// 	sizeOfNextStep = settings[ 'modify step size' ];
// }
// function prepareCrossFade(startAction, endAction, defaultDuration) {
// 	// Switch default / custom crossfade duration (according to the user's choice)
// 	const duration = setCrossFadeDuration(defaultDuration);
// 	// Make sure that we don't go on in singleStepMode, and that all actions are unpaused
// 	singleStepMode = false;
// 	unPauseAllActions();
// 	// If the current action is 'idle' (duration 4 sec), execute the crossfade immediately;
// 	// else wait until the current action has finished its current loop
// 	if (startAction === idleAction) { executeCrossFade(startAction, endAction, duration);
// 	} else { synchronizeCrossFade(startAction, endAction, duration); }
// }
// function setCrossFadeDuration(defaultDuration) {
// 	// Switch default crossfade duration <-> custom crossfade duration
// 	if (settings[ 'use default duration' ]) { return defaultDuration;
// 	} else { return settings[ 'set custom duration' ]; }
// }
// function synchronizeCrossFade(startAction, endAction, duration) {
// 	mixer.addEventListener('loop', onLoopFinished);
// 	function onLoopFinished(event) {
// 		if (event.action === startAction) {
// 			mixer.removeEventListener('loop', onLoopFinished);
// 			executeCrossFade(startAction, endAction, duration);
// 		}
// 	}
// }
// function executeCrossFade(startAction, endAction, duration) {
// 	// Not only the start action, but also the end action must get a weight of 1 before fading
// 	// (concerning the start action this is already guaranteed in this place)
// 	setWeight(endAction, 1);
// 	endAction.time = 0;
// 	// Crossfade with warping - you can also try without warping by setting the third parameter to false
// 	startAction.crossFadeTo(endAction, duration, true);
// }
// // This function is needed, since animationAction.crossFadeTo() disables its start action and sets
// // the start action's timeScale to ((start animation's duration) / (end animation's duration))
// function setWeight(action, weight) {
// 	action.enabled = true;
// 	action.setEffectiveTimeScale(1);
// 	action.setEffectiveWeight(weight);
// }
// // Called by the render loop
// function updateWeightSliders() {
// 	settings[ 'modify idle weight' ] = idleWeight;
// 	settings[ 'modify walk weight' ] = walkWeight;
// 	settings[ 'modify run weight' ] = runWeight;
// }
// // Called by the render loop
// function updateCrossFadeControls() {
// 	if (idleWeight === 1 && walkWeight === 0 && runWeight === 0) {
// 		crossFadeControls[ 0 ].disable();
// 		crossFadeControls[ 1 ].enable();
// 		crossFadeControls[ 2 ].disable();
// 		crossFadeControls[ 3 ].disable();
// 	}
// 	if (idleWeight === 0 && walkWeight === 1 && runWeight === 0) {
// 		crossFadeControls[ 0 ].enable();
// 		crossFadeControls[ 1 ].disable();
// 		crossFadeControls[ 2 ].enable();
// 		crossFadeControls[ 3 ].disable();
// 	}
// 	if (idleWeight === 0 && walkWeight === 0 && runWeight === 1) {
// 		crossFadeControls[ 0 ].disable();
// 		crossFadeControls[ 1 ].disable();
// 		crossFadeControls[ 2 ].disable();
// 		crossFadeControls[ 3 ].enable();
// 	}
// }