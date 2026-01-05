import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

function createControls(camera, canvas) {
	const controls = new OrbitControls(camera, canvas);
	// controls.minDistance = 20;
	// controls.maxDistance = 20;
	// controls.enableZoom = false;
	controls.enableDamping = true; // inertia
	// controls.maxPolarAngle = Math.PI / 2;
	controls.tick = () => controls.update();
	return controls;
}

export { createControls };