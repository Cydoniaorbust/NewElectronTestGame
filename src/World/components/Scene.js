import * as THREE from 'three';

function createScene() {
	const scene = new THREE.Scene();

	scene.add(new THREE.AxesHelper(5));
	scene.background = new THREE.Color(0xa0a0a0);
	scene.fog = new THREE.Fog( 0xa0a0a0, 10, 50 );
	
	return scene;
}

export { createScene };