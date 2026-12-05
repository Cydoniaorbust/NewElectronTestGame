import * as THREE from 'three';

class Weapon {
	constructor(camera, renderer, scene, targets, container) {
		this.camera = camera;
		this.renderer = renderer;
		this.scene = scene;
		this.targets = targets;
		this.raycaster = new THREE.Raycaster();
		this.raycaster.far = 100;
		this.tracer = null;
		this.tracerTime = 0;
		this.tracerDuration = 0.12;

		this.status = document.createElement('div');
		this.status.textContent = 'Left-click to fire';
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
			if (event.button === 0 && document.pointerLockElement === this.renderer.domElement) {
				this.fire();
			}
		};
		this.renderer.domElement.addEventListener('pointerdown', this.onPointerDown);
	}

	fire() {
		this.scene.updateMatrixWorld(true);
		this.raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);

		const activeTargets = this.targets
			.filter((target) => target.health > 0)
			.map((target) => target.model);
		const hits = this.raycaster.intersectObjects(activeTargets, true);
		const origin = this.raycaster.ray.origin;
		const end = hits.length
			? hits[0].point
			: origin.clone().addScaledVector(this.raycaster.ray.direction, this.raycaster.far);

		this.showTracer(origin, end);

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

	showTracer(origin, end) {
		this.removeTracer();

		const geometry = new THREE.BufferGeometry().setFromPoints([origin, end]);
		const material = new THREE.LineBasicMaterial({
			color: 0xffe066,
			transparent: true,
		});
		this.tracer = new THREE.Line(geometry, material);
		this.tracerTime = this.tracerDuration;
		this.scene.add(this.tracer);
	}

	tick(delta) {
		if (!this.tracer) return;

		this.tracerTime -= delta;
		this.tracer.material.opacity = Math.max(0, this.tracerTime / this.tracerDuration);
		if (this.tracerTime <= 0) {
			this.removeTracer();
		}
	}

	removeTracer() {
		if (!this.tracer) return;

		this.scene.remove(this.tracer);
		this.tracer.geometry.dispose();
		this.tracer.material.dispose();
		this.tracer = null;
	}
}

export { Weapon };
