import * as THREE from 'three';

class KeyboardController {
	constructor(model, others, camera) {
		this.model = model;
		this.others = others;
		this.camera = camera;
		this.keys = new Set();
		this.prevKeys = new Set();

		window.addEventListener('keydown', (e) => { this.keys.add(e.code); });
		window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
	}
	tick(delta) {
		const camera = this.camera;

		const justPressed = (code) => 
			this.keys.has(code) && !this.prevKeys.has(code);

		const dir = this.model.direction;
		dir.set(0, 0, 0);

		const forward = new THREE.Vector3();
		camera.getWorldDirection(forward);
		forward.y = 0;
		forward.normalize();

		const right = new THREE.Vector3();
		right.crossVectors(forward, camera.up).normalize();

		if (this.keys.has('KeyW')) dir.add(forward);
		if (this.keys.has('KeyS')) dir.sub(forward);
		if (this.keys.has('KeyD')) dir.add(right);
		if (this.keys.has('KeyA')) dir.sub(right);

		if (justPressed('KeyT')) {
			this.model.autoTarget = !this.model.autoTarget;
			this.model.target = null;
			console.log('AutoTarget:', this.model.autoTarget);
		}

		let mode = this.model.walkingSpeed;
		if (this.keys.has('ShiftLeft')) mode = this.model.runningSpeed;
		// dir.normalize();
		this.model.speed = dir.length() * mode;
		console.log(this.model.speed);
	// Targeting
		let closest = null;
		let minDist = Infinity;
		const lockOnRadius = 5;

		for (const candidate of this.others) {
			if (candidate === this.model) continue; // don’t target self
			const dist = candidate.position.distanceTo(this.model.position);
			
			if (dist < minDist) {
				minDist = dist;
				closest = candidate;
			}
		}

		if (this.model.autoTarget && minDist < lockOnRadius) { this.model.target = closest;
		} else { this.model.target = null; }
	//
		this.prevKeys = new Set(this.keys);
	}
}

export { KeyboardController };