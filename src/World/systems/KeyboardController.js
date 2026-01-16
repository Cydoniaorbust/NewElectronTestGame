import * as THREE from 'three';

class KeyboardController {
	constructor(model, others, camera) {
		this.model = model;
		this.others = others;
		this.camera = camera;
		this.keys = new Set();
		this.prevKeys = new Set();
		//const keys = {};
		window.addEventListener('keydown', (e) => { this.keys.add(e.code); });
		window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
		// window.addEventListener('keydown', (e) => { keys[e.code] = true; });
		// window.addEventListener('keyup', (e) => { keys[e.code] = false; });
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

		// if (this.keys.has('KeyQ')) this.model.target = this.fire;
		// if (this.keys.has('KeyE')) this.model.target = this.earth;
		if (justPressed('KeyT')) {
			this.model.autoTarget = !this.model.autoTarget;
			this.model.target = null;
			console.log('AutoTarget:', this.model.autoTarget);
		}
		// if (this.keys.has('KeyT')) this.model.target = null;

		let mode = this.model.walkingSpeed;
		if (this.keys.has('ShiftLeft')) mode = this.model.runningSpeed;
		// dir.normalize();
		this.model.speed = dir.length() * mode;
		console.log(this.model.speed);

		let closest = null;
		let minDist = Infinity;

		for (const candidate of this.others) {
			if (candidate === this.model) continue; // don’t target self
			const dist = candidate.position.distanceTo(this.model.position);
			
			if (dist < minDist) {
				minDist = dist;
				closest = candidate;
			}
		}

		const lockOnRadius = 5;

		// if (minDist < lockOnRadius) { this.model.target = closest;
		// } else { this.model.target = null; }

		if (this.model.autoTarget && minDist < lockOnRadius) { this.model.target = closest;
		} else { this.model.target = null; }

		this.prevKeys = new Set(this.keys);
	}
}

export { KeyboardController };