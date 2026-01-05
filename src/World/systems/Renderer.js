import * as THREE from 'three';
import { WebGLRenderer } from 'three';

function createRenderer() {
	const renderer = new WebGLRenderer({ antialias: true });
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = THREE.PCFSoftShadowMap;
	//THREE.BasicShadowMap → fastest, low quality
	//THREE.PCFShadowMap → good balance
	//THREE.PCFSoftShadowMap → smooth, best for realism
	//THREE.VSMShadowMap → soft, requires WebGL 2

	return renderer;
}

export { createRenderer };