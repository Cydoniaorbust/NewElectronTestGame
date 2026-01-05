import * as THREE from 'three';

import {
	MathUtils,
	Mesh,
} from 'three';

function createMaterial(obj) {
	const textureLoader = new THREE.TextureLoader();
	const texture = textureLoader.load('/assets/textures/uv-test-col.png', (texture) => {
		material.map = texture;
		material.needsUpdate = true;
	});

	const material = obj.material;

	return material;
}

function createCube(obj) {
	const geometry = new THREE.BoxGeometry(2, 2, 2);
	const cube = new Mesh(geometry, createMaterial(obj.cube));

	cube.position.copy(obj.cube.position);
	cube.castShadow = true;
	const radiansPerSecond = MathUtils.degToRad(360);

	cube.tick = (delta) => {
		cube.visible = obj.cube.enable;
		if(obj.cube.rotate) { cube.rotation.y += obj.cube.speed * radiansPerSecond * delta; }
	}

	return cube;
}

function createCone(obj) {
	const geometry = new THREE.ConeGeometry(3, 8);
	const cone = new Mesh(geometry, createMaterial(obj.cone));

	cone.position.copy(obj.cone.position);
	cone.castShadow = true;
	const radiansPerSecond = MathUtils.degToRad(360);

	cone.tick = (delta) => {
		cone.visible = obj.cone.enable;
		if(obj.cone.rotate) {
			cone.rotation.y += obj.cone.speed * radiansPerSecond * delta;
		}
		else {
			cone.rotation.x = MathUtils.degToRad(obj.cone.rotation.x);
			cone.rotation.y = MathUtils.degToRad(obj.cone.rotation.y);
			cone.rotation.z = MathUtils.degToRad(obj.cone.rotation.z);
		}
	}

	return cone;
}

function createGrid(obj) {
	const geometry = new THREE.BufferGeometry();

	const indices = [];

	const vertices = [];
	const normals = [];
	const colors = [];

	const size = 50;
	const segments = 25;

	const halfSize = size / 2;
	const segmentSize = size / segments;

	const _color = new THREE.Color();

	// generate vertices, normals and color data for a simple grid geometry
	for (let i = 0; i <= segments; i++) {
		const y = (i * segmentSize) - halfSize;
		for (let j = 0; j <= segments; j++) {
			const x = (j * segmentSize) - halfSize;

			vertices.push(x, Math.random() * 1, y);
			// normals.push(0, 0, 1);

			const r = (x / size) + 0.5;
			const g = (y / size) + 0.5;
			// const r = Math.floor(x / size) + 0.5;
			// const g = Math.floor(y / size) + 0.5;
			// const r = -(j%2)*(x / size) + 0.5;
			// const g = -(i%2)*(y / size) + 0.5;

			_color.setRGB(r, g, 1, THREE.SRGBColorSpace);
			colors.push(_color.r, _color.g, _color.b);
		}
	}
	// generate indices (data for element array buffer)
	for (let i = 0; i < segments; i++) {
		for (let j = 0; j < segments; j++) {
			const a = i * (segments + 1) + (j + 1);
			const b = i * (segments + 1) + j;
			const c = (i + 1) * (segments + 1) + j;
			const d = (i + 1) * (segments + 1) + (j + 1);

			// generate two faces (triangles) per iteration
			indices.push(a, b, d); // face one
			indices.push(b, c, d); // face two
		}
	}

	geometry.setIndex(indices);
	geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
	// geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
	geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
	geometry.computeVertexNormals();

	const mesh = new Mesh(geometry, obj.grid.material);
	mesh.receiveShadow = true;

	mesh.tick = () => {
		mesh.visible = obj.grid.enable;
		if(obj.grid.position) { mesh.position.copy(obj.grid.position); }
	}

	return mesh;
}

function createPlane(obj) {
	const geometry = new THREE.PlaneGeometry(100, 100);
	const material = new THREE.MeshPhongMaterial({ color: 0xcbcbcb, depthWrite: false });
	const mesh = new THREE.Mesh(geometry, material);

	mesh.rotation.x = - Math.PI / 2;
	mesh.receiveShadow = true;

	mesh.tick = () => {
		mesh.visible = obj.plane.enable;
		if(obj.plane.position) { mesh.position.copy(obj.plane.position); }
	}

	return mesh;
}

export { 
	createCone,
	createCube,
	createGrid,
	createPlane,
};