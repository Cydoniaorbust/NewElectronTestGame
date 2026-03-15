import * as THREE from 'three';

import { MathUtils } from 'three';

function createCamera(position) {
	const camera = new THREE.PerspectiveCamera(
		45, // fov
		1, // aspect relying on dimensions of the container
		//window.innerWidth / window.innerHeight, // aspect ratio
		1, // near clipping plane
		500 // far clipping plane
	);

	if (position instanceof THREE.Vector3) {
		camera.position.copy(position);
// this looks nice
	} else if (position?.x !== undefined) {
		camera.position.set(position.x, position.y, position.z);
	}

	return camera;
}

export { createCamera };