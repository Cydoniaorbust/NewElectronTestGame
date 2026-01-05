import * as THREE from 'three';

import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MathUtils } from 'three';
import { setupModel } from './setupModel.js';

async function loadElements(obj) {
	const loader = new GLTFLoader();

	const [
		stormData, 
		earthData, 
		fireData] = await Promise.all([
			loader.loadAsync('/assets/models/soldier.glb'),
			loader.loadAsync('/assets/models/soldier.glb'),
			loader.loadAsync('/assets/models/soldier.glb'),
	]);

	const storm = setupModel(stormData, obj);
		storm.position.set(1.732, 0, 3);
		storm.rotateZ(Math.atan2(-1.732, -3));
		// storm.rotateZ(MathUtils.degToRad(-150));
		// storm.rotateZ(Math.atan2(1.732, 3));
	const earth = setupModel(earthData, obj);
		earth.position.set(1.732, 0, -3);
		earth.rotateZ(Math.atan2(-1.732, 3));
		// earth.rotateZ(MathUtils.degToRad(-30));
		// earth.rotateZ(Math.atan2(1.732, -3));
	const fire = setupModel(fireData, obj);
		fire.position.set(-3.464, 0, 0);
		fire.rotateZ(Math.atan2(3.464, 0));
		// fire.rotateZ(MathUtils.degToRad(90));
		// fire.rotateZ(Math.atan2(-3.464, 0));

	console.log('Heed my call!', storm, earth, fire);

	return {
		storm,
		earth,
		fire,
		all: [storm, earth, fire]
	};
}

export { loadElements };