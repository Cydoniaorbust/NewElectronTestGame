import * as THREE from 'three';

import { MathUtils } from 'three';

function createCamera() {
	const camera = new THREE.PerspectiveCamera(
		45, // fov
		1, // aspect relying on dimensions of the container
		//window.innerWidth / window.innerHeight, // aspect ratio
		1, // near clipping plane
		500 // far clipping plane
	);

	return camera;
}

export { createCamera };