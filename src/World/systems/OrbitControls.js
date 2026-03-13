import * as THREE from 'three';

import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

function createControls(camera, target, canvas) {
	const controls = new OrbitControls(camera, canvas);
	
	// controls.enablePan = false;
	// controls.enableZoom = false;
	controls.enableDamping = true; // inertia
	controls.dampingFactor = 0.1;
	// controls.minPolarAngle = Math.PI / 2.5;
	// controls.maxPolarAngle = Math.PI / 2.5;

	if (target instanceof THREE.Vector3) {
		controls.target.copy(target);
	} else if (target?.x !== undefined) {
		controls.target.set(target.x, target.y, target.z);
	}
	
	controls.tick = () => controls.update();
	
	return controls;
}

export { createControls };