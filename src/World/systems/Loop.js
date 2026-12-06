import * as THREE from 'three';

class Loop {
	constructor(camera, scene, renderer) {
		this.camera = camera;
		this.scene = scene;
		this.renderer = renderer;
		this.updatables = [];
		this.clock = new THREE.Clock();
	}
	start() {
		this.clock.start();
		this.renderer.setAnimationLoop(() => {
			this.tick();
			this.renderer.render(this.scene, this.camera);
		});
	}
	stop() {
		this.renderer.setAnimationLoop(null);
		this.clock.stop();
	}
	tick() {
		const delta = this.clock.getDelta();
		for (const object of this.updatables) {
			object.tick?.(delta);
		}

	// 	console.log(
	// 		'cam.x:',
	// 		this.camera.position.x.toFixed(4),
	// 		'y:',
	// 		this.camera.position.y.toFixed(4),
	// 		'z:',
	// 		this.camera.position.z.toFixed(4),
	// 	);
	}
}

export { Loop };