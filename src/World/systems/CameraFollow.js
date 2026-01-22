import * as THREE from 'three';

class CameraFollow {
	constructor(controls, target) {
		this.controls = controls;
		this.target = target;
		this.offset = new THREE.Vector3();
		this.offset.copy(controls.object.position)
			.sub(controls.target);
			// Vector subbing calculates the distance between vectors
	}

	tick() {
		// this.controls.object.position.copy(
		// 	this.controls.target
		// ).add(this.offset);

		this.controls.target.set(
			this.target.position.x,
			this.target.position.y + 1.5,
			this.target.position.z
		);

		this.controls.update();
	};
}

export { CameraFollow };