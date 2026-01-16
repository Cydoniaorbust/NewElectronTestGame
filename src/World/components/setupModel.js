import * as THREE from 'three';

import { AnimationMixer } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MathUtils } from 'three';

function lerpAngle(a, b, t) {
	let diff = b - a;

	// Wrap to range -PI to PI
	while (diff < -Math.PI) diff += Math.PI * 2;
	while (diff > Math.PI) diff -= Math.PI * 2;

	return a + diff * t;
}

function setupModel(data, obj) {
	const model = data.scene.children[0];
	model.traverse((node) => { if (node.isMesh) { node.castShadow = true; } });
// Animation Setup
	const mixer = new AnimationMixer(model);

	const actions = data.animations.map((clip) => mixer.clipAction(clip));
	actions[0].play();

	// model.castShadow = obj.grunt.castShadow;
	model.direction = new THREE.Vector3();
	model.scale.copy(obj.grunt.scale);
	model.speed = obj.grunt.speed;
	model.turnSpeed = obj.grunt.turnSpeed;
	model.runningSpeed = obj.grunt.runningSpeed;
	model.walkingSpeed = obj.grunt.walkingSpeed;

	model.target = null;
	model.autoTarget = true;

	model.tick = (delta) => {
		mixer.update(delta);

		const currentAngle = model.rotation.z;
		let targetAngle = currentAngle;
		
		if (model.speed > 0) {
			const move = model.direction.clone().multiplyScalar(model.speed * delta);
			model.position.add(move);
			
			targetAngle = Math.atan2(model.direction.x, model.direction.z);
		}

		if (model.target) {
			targetAngle = Math.atan2(
				model.target.position.x - model.position.x,
				model.target.position.z - model.position.z
			);
		}
		model.rotation.z = lerpAngle(currentAngle, targetAngle, delta * model.turnSpeed);
	}

	model.actions = actions;
	return model;
}

export { setupModel };