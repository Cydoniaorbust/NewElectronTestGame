import WebGL from 'three/addons/capabilities/WebGL.js';
import { World } from './World/World.js';

async function main() {
	const container = document.querySelector('#scene-container');

	const world = new World(container);
	await world.init();

	// Setup start button
	const startButton = document.getElementById('start');
	if (startButton) {
		startButton.textContent = 'Click to Play';
		startButton.style.position = 'absolute';
		startButton.style.top = '50%';
		startButton.style.left = '50%';
		startButton.style.transform = 'translate(-50%, -50%)';
		startButton.style.padding = '10px 20px';
		startButton.style.fontSize = '16px';
		startButton.style.cursor = 'pointer';
		startButton.style.zIndex = '100';

		startButton.onclick = function () {
			// Start animation loop when button clicked
			world.start();
			startButton.style.display = 'none';
			// Setup UI after starting
			world.setupUI();
			// Request pointer lock for camera control
			world.movementController.requestPointerLock();
		};
	}
}

main().catch((err) => {
	console.error(err);
});