import * as THREE from 'three';

class CameraFollow {
	constructor(controls, target, pivot) {
		this.controls = controls;
		this.target = target;
		this.pivot = pivot;
	}

	tick() {
		this.pivot.position.x = this.target.position.x;
		this.pivot.position.z = this.target.position.z;

		this.controls.target.set(
			this.target.position.x,
			this.target.position.y + 1.5,
			this.target.position.z
		);

		this.controls.update();
	};
}

export { CameraFollow };