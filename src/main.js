import WebGL from 'three/addons/capabilities/WebGL.js';
import { World } from './World/World.js';

async function main() {
	const container = document.querySelector('#scene-container');

	const world = new World(container);
	await world.init();

	var x = document.getElementById('start');
	x.onclick = function () {
		document.getElementById('start').remove();
		this.remove();

		world.start();
	}
}

main().catch((err) => {
	console.error(err);
});