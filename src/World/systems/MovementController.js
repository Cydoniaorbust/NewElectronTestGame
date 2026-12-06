import * as THREE from 'three';
import { CapsuleCamera } from './CapsuleCamera.js';

class MovementController extends CapsuleCamera {
	constructor(camera, renderer, model = null, others = []) {
		super(camera, renderer);
		this.model = model;
		this.others = others;
		this.mode = model ? 'model' : 'capsule'; // 'capsule' or 'model'

		// KeyboardController features
		this.keys = new Set();
		this.prevKeys = new Set();
	}

	onDocumentKey(e) {
		const isKeyDown = e.type === 'keydown';

		// Track all keys for model mode logic
		if (isKeyDown) {
			this.keys.add(e.code);
		} else {
			this.keys.delete(e.code);
		}

		// Update capsule mode booleans (parent uses these)
		if (e.code === 'KeyW') this.moveForward = isKeyDown;
		if (e.code === 'KeyS') this.moveBackward = isKeyDown;
		if (e.code === 'KeyA') this.moveLeft = isKeyDown;
		if (e.code === 'KeyD') this.moveRight = isKeyDown;
	}

	resetInput() {
		this.keys.clear();
		this.prevKeys.clear();
		super.resetInput();
	}

	tick(delta) {
		if (this.mode === 'capsule') {
			// Use parent's capsule movement
			super.tick(delta);
		} else if (this.mode === 'model' && this.model) {
			// Update model movement instead
			this.updateModelMovement(delta);
		}
	}

	updateModelMovement(delta) {
		const camera = this.camera;

		const justPressed = (code) =>
			this.keys.has(code) && !this.prevKeys.has(code);

		// Calculate movement direction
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

		// AutoTarget toggle
		if (justPressed('KeyT')) {
			this.model.autoTarget = !this.model.autoTarget;
			this.model.target = null;
			console.log('AutoTarget:', this.model.autoTarget);
		}

		// Calculate speed based on direction and movement mode
		let movementMode = this.model.walkingSpeed;
		if (this.keys.has('ShiftLeft')) movementMode = this.model.runningSpeed;
		this.model.speed = dir.length() * movementMode;

		// Auto-targeting system
		let closest = null;
		let minDist = Infinity;
		const lockOnRadius = 5;

		for (const candidate of this.others) {
			if (candidate === this.model) continue;
			const dist = candidate.position.distanceTo(this.model.position);

			if (dist < minDist) {
				minDist = dist;
				closest = candidate;
			}
		}

		if (this.model.autoTarget && minDist < lockOnRadius) {
			this.model.target = closest;
		} else {
			this.model.target = null;
		}

		// Follow model with camera pivot
		this.model.getWorldPosition(this.v);
		this.pivot.position.lerp(this.v, 0.1);

		// Track previous keys for justPressed logic
		this.prevKeys = new Set(this.keys);
	}

	setMode(mode) {
		if (mode === 'capsule' || mode === 'model') {
			this.mode = mode;
			if (mode === 'model' && this.model) {
				this.model.getWorldPosition(this.v);
				this.pivot.position.copy(this.v);
			}
		}
	}

	getMode() {
		return this.mode;
	}
}

export { MovementController };
