import * as THREE from 'three';

import { MathUtils } from 'three';

function createAmbientlLight(settings) {
	const light = new THREE.AmbientLight(settings.color, settings.intensity);

	const radiansPerSecond = MathUtils.degToRad(settings.stepInDegrees);
	let brightness = 0;
	light.tick = (delta) => {
		if(!settings.enable) { light.intensity = 0; }
		else {
			if(!settings.flicker) { light.intensity = settings.intensity; }
			else {
				brightness += settings.speedOfChange * radiansPerSecond * delta;
				light.intensity = Math.cos(brightness) * settings.intensity;
			}
		}
	};

	return light;
}
function createDirectionalLight(settings) {
	const light = new THREE.DirectionalLight(settings.color, settings.intensity);
	if (settings.position) light.position.set(settings.position);
	light.castShadow = true;
	light.shadow.mapSize.set(2048, 2048);
	// light.shadow.camera.near = 1;
	// light.shadow.camera.far = 30;
	// light.shadow.camera.left = -10;
	// light.shadow.camera.right = 10;
	// light.shadow.camera.top = 10;
	// light.shadow.camera.bottom = -10;
	// light.shadow.bias = -0.0005;
	// target is not yet implemented
	const radiansPerSecond = MathUtils.degToRad(settings.stepInDegrees);
	let brightness = 0;
	light.tick = (delta) => {
		if (settings.position) light.position.copy(settings.position);
		if(!settings.enable) { light.intensity = 0; }
		else {
			if(!settings.flicker) { light.intensity = settings.intensity; }
			else {
				brightness += settings.speedOfChange * radiansPerSecond * delta;
				light.intensity = 1 + Math.cos(brightness) * settings.intensity;
			}
		}
	};

	return light;
}
function createHemisphereLight(settings) {
	const light = new THREE.HemisphereLight(settings.skyColor, settings.groundColor, settings.intensity);

	const radiansPerSecond = MathUtils.degToRad(settings.stepInDegrees);
	let brightness = 0;
	light.tick = (delta) => {
		light.color.setHex(settings.skyColor);
		light.groundColor.setHex(settings.groundColor);
		if(!settings.enable) { light.intensity = 0; }
		else {
			if(!settings.flicker) { light.intensity = settings.intensity; }
			else {
				brightness += settings.speedOfChange * radiansPerSecond * delta;
				light.intensity = Math.cos(brightness) * settings.intensity;
			}
		}
	};

	return light;
}
function createPointLight(settings) {
	const light = new THREE.PointLight(settings.color, settings.intensity, settings.distance, settings.decay);
	light.position.copy(settings.position);

	const radiansPerSecond = MathUtils.degToRad(settings.stepInDegrees);
	let brightness = 0;
	light.tick = (delta) => {
		light.position.copy(settings.position);
		if(!settings.enable) { light.intensity = 0; }
		else {
			if(!settings.flicker) { light.intensity = settings.intensity; }
			else {
				brightness += settings.speedOfChange * radiansPerSecond * delta;
				light.intensity = Math.cos(brightness) * settings.intensity;
			}
		}
	};

	return light;
}
// function createRectAreaLight(color, intensity, width, height, position) {
// 	const light = new THREE.RectArealLight(color, intensity, width, height);
// 	light.position.set(position);
// 	light.lookAt( 0, 0, 0 );
// 	return light;
// }
// function createSpotLight(color, intensity, distance = 0, angle = Math.PI / 3, penumbra = 0, decay = 2, position) {
// 	const light = new THREE.SpotLight(color, intensity, distance, angle, penumbra, decay);
// 	light.position.set(position);
// 	return light;
// }

function letThereBeLight(lights) {
	let result = [];
	for (const light of lights) {
		switch (light.type) {
			case 1:
				result.push(createAmbientlLight(light));
				break;
			case 2:
				result.push(createDirectionalLight(light));
				break;
			case 3:
				result.push(createHemisphereLight(light));
				break;
			case 4:
				result.push(createPointLight(light));
				break;
			case 5:
				// result.push(createRectAreaLight(0xffffff, 1, 10, 10, { 5, 5, 0 }));
				break;
			case 6:
				// result.push(createSpotLight(0xffffff, 1, { 100, 1000, 100 }));
				break;
			default:
		}
	}
	return result;
}

export { letThereBeLight };