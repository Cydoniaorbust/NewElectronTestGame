import WebGL from 'three/addons/capabilities/WebGL.js';
import { World } from './World/World.js';

async function main() {
	const container = document.querySelector('#scene-container');

	const world = new World(container);
	await world.init();
	world.renderer.domElement.tabIndex = 0;

	// Setup start button
	const startButton = document.getElementById('start');
	const pauseMenu = document.getElementById('pause-menu');
	const resumeButton = document.getElementById('pause-resume');
	let hasStarted = false;
	let isPaused = false;
	let wasPointerLocked = document.pointerLockElement === world.renderer.domElement;

	function pauseGame() {
		if (!hasStarted || isPaused) return;

		isPaused = true;
		world.stop();
		world.movementController.resetInput();
		world.weapon.setAiming(false);
		pauseMenu.hidden = false;
		resumeButton.focus();

		if (document.pointerLockElement === world.renderer.domElement) {
			world.movementController.exitPointerLock();
		}
	}

	function resumeGame() {
		if (!hasStarted || !isPaused) return;

		isPaused = false;
		pauseMenu.hidden = true;
		world.start();
		world.renderer.domElement.focus();
		world.movementController.requestPointerLock();
	}

	window.addEventListener('keydown', (event) => {
		if (event.code !== 'Escape' || event.repeat || !hasStarted) return;

		event.preventDefault();
		event.stopPropagation();
		if (!isPaused) pauseGame();
	}, true);

	window.addEventListener('blur', pauseGame);
	document.addEventListener('visibilitychange', () => {
		if (document.hidden) pauseGame();
	});
	document.addEventListener('pointerlockchange', () => {
		const isPointerLocked = document.pointerLockElement === world.renderer.domElement;
		if (hasStarted && wasPointerLocked && !isPointerLocked && !isPaused) {
			pauseGame();
		}
		wasPointerLocked = isPointerLocked;
	});

	if (startButton && pauseMenu && resumeButton) {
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
			hasStarted = true;
			world.start();
			startButton.style.display = 'none';
			world.setupUI();
			world.renderer.domElement.focus();
			world.movementController.requestPointerLock();
		};
		resumeButton.addEventListener('click', resumeGame);
	}
}

main().catch((err) => {
	console.error(err);
});