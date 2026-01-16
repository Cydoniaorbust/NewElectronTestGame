import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

function createControls(camera, canvas) {
	const controls = new OrbitControls(camera, canvas);
	
	controls.target.set(0, 0, 0);
	controls.enablePan = false;
	controls.enableZoom = false;
	// controls.enableDamping = true; // inertia
	// controls.dampingFactor = 0.1;
	// controls.minPolarAngle = Math.PI / 2.5;
	// controls.maxPolarAngle = Math.PI / 2.5;

	controls.tick = () => controls.update();
	
	return controls;
}

export { createControls };