import * as THREE from 'three';

class CapsuleCamera {
	constructor(camera, renderer) {
		this.camera = camera;
		this.renderer = renderer;

		// Camera pivot system
		this.pivot = new THREE.Object3D();
		this.pivot.position.set(0, 1, 10);
		this.yaw = new THREE.Object3D();
		this.pitch = new THREE.Object3D();

		this.pivot.add(this.yaw);
		this.yaw.add(this.pitch);
		this.pitch.add(this.camera);

		// Movement state
		this.moveForward = false;
		this.moveBackward = false;
		this.moveLeft = false;
		this.moveRight = false;

		// Capsule (player body)
		this.capsule = this.createCapsule();

		// Physics helpers
		this.v = new THREE.Vector3();
		this.inputVelocity = new THREE.Vector3();
		this.euler = new THREE.Euler();
		this.quaternion = new THREE.Quaternion();

		// Pointer lock state
		this.pointerLocked = false;

		// Bound event handlers for cleanup
		this.boundMouseMove = (e) => this.onDocumentMouseMove(e);
		this.boundMouseWheel = (e) => this.onDocumentMouseWheel(e);
		this.boundKeyDown = (e) => this.onDocumentKey(e);
		this.boundKeyUp = (e) => this.onDocumentKey(e);

		// Setup event listeners
		this.setupEventListeners();
	}

	createCapsule() {
		const geometry = new THREE.CapsuleGeometry();
		const material = new THREE.MeshBasicMaterial({
			color: 0x00ff00,
			wireframe: true,
		});
		const capsule = new THREE.Mesh(geometry, material);
		capsule.position.y = 1.5;
		return capsule;
	}

	setupEventListeners() {
		// Only setup pointer lock listener initially
		document.addEventListener('pointerlockchange', () => this.onPointerLockChange(), false);
		
		// this.renderer.domElement.addEventListener('click', () => this.requestPointerLock());
	}

	onDocumentMouseMove(e) {
		this.yaw.rotation.y -= e.movementX * 0.002;
		const v = this.pitch.rotation.x - e.movementY * 0.002;
		if (v > -1 && v < 0.1) {
			this.pitch.rotation.x = v;
		}
	}

	onDocumentMouseWheel(e) {
		const v = this.camera.position.z + e.deltaY * 0.005;
		if (v >= 2 && v <= 10) {
			this.camera.position.z = v;
		}
	}

	onDocumentKey(e) {
		const isKeyDown = e.type === 'keydown';

		if (e.code === 'KeyW') this.moveForward = isKeyDown;
		if (e.code === 'KeyS') this.moveBackward = isKeyDown;
		if (e.code === 'KeyA') this.moveLeft = isKeyDown;
		if (e.code === 'KeyD') this.moveRight = isKeyDown;
	}

	onPointerLockChange() {
		if (document.pointerLockElement === this.renderer.domElement) {
			this.pointerLocked = true;
			
			// Add input listeners when pointer is locked
			document.addEventListener('keydown', this.boundKeyDown, false);
			document.addEventListener('keyup', this.boundKeyUp, false);
			this.renderer.domElement.addEventListener('mousemove', this.boundMouseMove, false);
			this.renderer.domElement.addEventListener('wheel', this.boundMouseWheel, false);
		} else {
			this.pointerLocked = false;
			
			// Remove input listeners when pointer is unlocked
			document.removeEventListener('keydown', this.boundKeyDown, false);
			document.removeEventListener('keyup', this.boundKeyUp, false);
			this.renderer.domElement.removeEventListener('mousemove', this.boundMouseMove, false);
			this.renderer.domElement.removeEventListener('wheel', this.boundMouseWheel, false);
			this.resetInput();
		}
	}

	resetInput() {
		this.moveForward = false;
		this.moveBackward = false;
		this.moveLeft = false;
		this.moveRight = false;
	}

	onWindowResize() {
		// Handled by Resizer component
	}

	tick(delta) {
		// Calculate input velocity
		this.inputVelocity.set(0, 0, 0);

		if (this.moveForward) {
			this.inputVelocity.z = -10 * delta;
		}
		if (this.moveBackward) {
			this.inputVelocity.z = 10 * delta;
		}
		if (this.moveLeft) {
			this.inputVelocity.x = -10 * delta;
		}
		if (this.moveRight) {
			this.inputVelocity.x = 10 * delta;
		}

		// Apply camera rotation to input velocity
		this.euler.y = this.yaw.rotation.y;
		this.quaternion.setFromEuler(this.euler);
		this.inputVelocity.applyQuaternion(this.quaternion);

		// Update capsule position
		this.capsule.position.add(this.inputVelocity);

		// Follow capsule with pivot (smooth camera follow)
		this.capsule.getWorldPosition(this.v);
		this.pivot.position.lerp(this.v, 0.1);
	}

	requestPointerLock() { this.renderer.domElement.requestPointerLock(); }
	exitPointerLock() { document.exitPointerLock(); }

	getPivot() { return this.pivot; }
	getCapsule() { return this.capsule; }
	getPointerLocked() { return this.pointerLocked; }

	setPointerLocked(value) { this.pointerLocked = value; }
}

export { CapsuleCamera };
