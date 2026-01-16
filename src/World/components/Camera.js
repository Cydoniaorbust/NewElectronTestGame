import * as THREE from 'three';

import { MathUtils } from 'three';

function createCamera(obj) {
	const camera = new THREE.PerspectiveCamera(
		45, // fov
		1, // aspect relying on dimensions of the container
		//window.innerWidth / window.innerHeight, // aspect ratio
		1, // near clipping plane
		500 // far clipping plane
	);
	// camera.position.copy(obj.position);
	camera.position.set(-6, 4, 8);
	
	// let angle = 0;
	// const radiansPerSecond = MathUtils.degToRad(360);

	camera.tick = () => {};
	// camera.tick = (delta) => {
	// 	if(obj.rotate) {
	// 		angle += obj.speed * radiansPerSecond * delta;
	// 		const radius = 10;
	// 		camera.position.x = Math.sin(angle) * radius;
	// 		camera.position.z = Math.cos(angle) * radius;
	// 		camera.lookAt(0, 1, 0);
	// 	}
	// };

	return camera;
}

export { createCamera };