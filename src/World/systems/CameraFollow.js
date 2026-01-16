import * as THREE from 'three';

class CameraFollow {
	// constructor(camera, controls, target) {
	// 	this.camera = camera;
	// 	this.controls = controls;
	// 	this.target = target;

	// 	this.offset = new THREE.Vector3(-6, 4, 8);
	// 	this.smoothness = 10;

	// 	this._desiredPos = new THREE.Vector3();
	// }

	// tick(delta) {
	// 	this._desiredPos
	// 		.copy(this.target.position)
	// 		.add(this.offset);

	// 	this.camera.position.lerp(
	// 		this._desiredPos,
	// 		1 - Math.exp(-this.smoothness * delta)
	// 	);

	// 	this.controls.target.copy(this.target.position);
	// }

	// This was fixed camera option

	constructor(controls, target) {
		this.controls = controls;
		this.target = target;
	}
	tick() {
		this.controls.target.set(
			this.target.position.x,
			this.target.position.y + 1.5,
			this.target.position.z
		);
		// this.controls.target.copy(this.target.position);
		this.controls.update();

		console.log(
	'storm.y:', this.target.position.y.toFixed(4),
	'target.y:', this.controls.target.y.toFixed(4)
);
	}
}

export { CameraFollow };