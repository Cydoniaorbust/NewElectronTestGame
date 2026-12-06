import * as THREE from 'three';

class Weapon {
	constructor(camera, renderer, scene, targets, container, shooter) {
		this.camera = camera;
		this.renderer = renderer;
		this.scene = scene;
		this.targets = targets;
		this.container = container;
		this.shooter = shooter;
		this.face = shooter?.getObjectByName('head_05') ?? null;
		this.muzzlePosition = new THREE.Vector3();
		this.faceForward = new THREE.Vector3();
		this.faceWorldQuaternion = new THREE.Quaternion();
		this.cameraDirection = new THREE.Vector3();
		this.worldUpOffset = new THREE.Vector3(0, 1.62, 0);
		this.raycaster = new THREE.Raycaster();
		this.raycaster.far = 100;
		this.tracer = null;
		this.tracerTime = 0;
		this.tracerDuration = 1.2;
		this.isAiming = false;
		this.hipCameraPosition = camera.position.clone();
		this.aimCameraPosition = this.hipCameraPosition.clone().add(
			new THREE.Vector3(0.15, 0, 0),
		);
		this.cameraMoveSpeed = 12;

		this.status = document.createElement('div');
		this.status.textContent = 'Right-click to aim; left-click to fire';
		this.status.style.cssText = [
			'position:absolute',
			'left:50%',
			'bottom:24px',
			'transform:translateX(-50%)',
			'padding:8px 12px',
			'color:white',
			'background:rgba(0,0,0,0.65)',
			'font:14px sans-serif',
			'pointer-events:none',
			'z-index:5',
		].join(';');
		container.appendChild(this.status);

		this.crosshair = document.createElement('div');
		this.crosshair.textContent = '+';
		this.crosshair.style.cssText = [
			'position:absolute',
			'left:50%',
			'top:50%',
			'transform:translate(-50%,-50%)',
			'color:white',
			'font:24px sans-serif',
			'text-shadow:0 0 3px black',
			'pointer-events:none',
			'z-index:5',
		].join(';');
		container.appendChild(this.crosshair);

		this.onPointerDown = (event) => {
			if (event.button === 2) {
				event.preventDefault();
				this.setAiming(!this.isAiming);
			} else if (event.button === 0 && this.isAiming) {
				this.fire();
			}
		};
		this.onContextMenu = (event) => event.preventDefault();
		this.wasPointerLocked = document.pointerLockElement === this.renderer.domElement;
		this.onPointerLockChange = () => {
			const isPointerLocked = document.pointerLockElement === this.renderer.domElement;
			if (this.wasPointerLocked && !isPointerLocked) {
				this.setAiming(false);
			}
			this.wasPointerLocked = isPointerLocked;
		};
		this.renderer.domElement.addEventListener('pointerdown', this.onPointerDown);
		this.renderer.domElement.addEventListener('contextmenu', this.onContextMenu);
		document.addEventListener('pointerlockchange', this.onPointerLockChange);
	}

	setAiming(isAiming) {
		if (this.isAiming === isAiming) return;

		this.isAiming = isAiming;
		this.status.textContent = isAiming
			? 'Aiming - left-click to fire'
			: 'Right-click to aim; left-click to fire';
		this.crosshair.style.color = isAiming ? '#ffffcc' : 'white';
	}

	fire() {
		if (!this.isAiming) return;

		this.scene.updateMatrixWorld(true);
		const origin = this.getMuzzlePosition();
		this.raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);

		const activeTargets = this.targets
			.filter((target) => target.health > 0)
			.map((target) => target.model);
		const aimHits = this.raycaster.intersectObjects(activeTargets, true);
		const maxRange = this.raycaster.far;
		if (aimHits.length) {
			this.cameraDirection
				.copy(aimHits[0].point)
				.sub(origin)
				.normalize();
		} else {
			this.camera.getWorldDirection(this.cameraDirection);
		}

		this.raycaster.set(origin, this.cameraDirection);
		this.raycaster.far = aimHits.length
			? Math.min(maxRange, origin.distanceTo(aimHits[0].point) + 0.01)
			: maxRange;
		const hits = this.raycaster.intersectObjects(activeTargets, true);
		this.raycaster.far = maxRange;

		this.showTracer(origin);

		if (!hits.length) {
			this.status.textContent = 'Miss';
			return;
		}

		let hitObject = hits[0].object;
		while (hitObject && !hitObject.userData.character) {
			hitObject = hitObject.parent;
		}

		const character = hitObject?.userData.character;
		if (!character) {
			this.status.textContent = 'Miss';
			return;
		}

		const health = character.takeDamage(25);
		this.status.textContent = health === 0
			? `${character.name} defeated`
			: `Hit ${character.name} - ${health}/${character.maxHealth} HP`;
	}

	getMuzzlePosition() {
		if (!this.shooter) {
			return this.camera.getWorldPosition(this.muzzlePosition).clone();
		}

		if (this.face) {
			this.face.getWorldPosition(this.muzzlePosition);
			this.face.getWorldQuaternion(this.faceWorldQuaternion);
			this.faceForward
				.set(0, 0, -1)
				.applyQuaternion(this.faceWorldQuaternion)
				.normalize();

			return this.muzzlePosition
				.addScaledVector(this.faceForward, 0.12)
				.clone();
		}

		this.shooter.getWorldPosition(this.muzzlePosition);
		return this.muzzlePosition.add(this.worldUpOffset).clone();
	}

	showTracer(origin) {
		this.removeTracer();

		this.camera.updateWorldMatrix(true, false);
		const start = origin.clone().project(this.camera);
		const startX = (start.x + 1) * this.container.clientWidth / 2;
		const startY = (1 - start.y) * this.container.clientHeight / 2;
		const endX = this.container.clientWidth / 2;
		const endY = this.container.clientHeight / 2;
		const length = Math.hypot(endX - startX, endY - startY);

		this.tracer = document.createElement('div');
		this.tracer.style.cssText = [
			'position:absolute',
			`left:${startX}px`,
			`top:${startY}px`,
			`width:${length}px`,
			'height:8px',
			`transform:translateY(-50%) rotate(${Math.atan2(endY - startY, endX - startX)}rad)`,
			'transform-origin:0 50%',
			'background:rgba(255,140,0,0.65)',
			'box-shadow:0 0 8px rgba(255,140,0,0.9)',
			'pointer-events:none',
			'z-index:4',
		].join(';');

		const core = document.createElement('div');
		core.style.cssText = [
			'position:absolute',
			'left:0',
			'top:50%',
			'width:100%',
			'height:2px',
			'transform:translateY(-50%)',
			'background:#ffffcc',
			'box-shadow:0 0 4px #ffff66',
		].join(';');
		this.tracer.appendChild(core);
		this.container.appendChild(this.tracer);
		this.tracerTime = this.tracerDuration;
	}

	tick(delta) {
		this.hipCameraPosition.z = this.camera.position.z;
		const targetCameraPosition = this.isAiming
			? this.aimCameraPosition
			: this.hipCameraPosition;
		const cameraLerp = 1 - Math.exp(-this.cameraMoveSpeed * delta);
		this.camera.position.lerp(targetCameraPosition, cameraLerp);

		if (!this.tracer) return;

		this.tracerTime -= delta;
		const fade = Math.max(0, this.tracerTime / this.tracerDuration);
		this.tracer.style.opacity = fade;
		if (this.tracerTime <= 0) {
			this.removeTracer();
		}
	}

	removeTracer() {
		if (!this.tracer) return;

		this.tracer.remove();
		this.tracer = null;
	}
}

export { Weapon };
