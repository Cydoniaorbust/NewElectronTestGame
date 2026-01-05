class KeyboardController {
	constructor(model, others) {
		this.model = model;
		this.others = others;
		this.keys = new Set();
		//const keys = {};
		window.addEventListener('keydown', (e) => { this.keys.add(e.code); });
		window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
		// window.addEventListener('keydown', (e) => { keys[e.code] = true; });
		// window.addEventListener('keyup', (e) => { keys[e.code] = false; });
	}
	tick(delta
		// , camera
	) {
		// const speed = 5 * delta;
		// if (this.keys.has('KeyW')) camera.position.z -= speed;
		// if (this.keys.has('KeyS')) camera.position.z += speed;
		// if (this.keys.has('KeyA')) camera.position.x -= speed;
		// if (this.keys.has('KeyD')) camera.position.x += speed;

		const dir = this.model.direction;
		dir.set(0, 0, 0);

		if (this.keys.has('KeyW')) dir.z -= 1;
		if (this.keys.has('KeyS')) dir.z += 1;
		if (this.keys.has('KeyA')) dir.x -= 1;
		if (this.keys.has('KeyD')) dir.x += 1;

		// if (this.keys.has('KeyQ')) this.model.target = this.fire;
		// if (this.keys.has('KeyE')) this.model.target = this.earth;
		// if (this.keys.has('KeyT')) this.model.target = null;

		let mode = this.model.walkingSpeed;
		if (this.keys.has('ShiftLeft')) mode = this.model.runningSpeed;
		// dir.normalize();
		this.model.speed = dir.length()*mode;
		console.log(this.model.speed);

		let closest = null;
		let minDist = Infinity;

		for (const candidate of this.others) {
			if (candidate === this.model) continue; // don’t target self
			const dist = candidate.position.distanceTo(this.model.position);
			
			if (dist < minDist) {
				minDist = dist;
				closest = candidate;
			}
		}

		const lockOnRadius = 5;

		if (minDist < lockOnRadius) { this.model.target = closest;
		} else { this.model.target = null; }
	}
}

export { KeyboardController };