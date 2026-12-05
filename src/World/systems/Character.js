class Character {
	constructor(model, name, maxHealth = 100) {
		this.model = model;
		this.name = name;
		this.maxHealth = maxHealth;
		this.health = maxHealth;

		this.model.userData.character = this;
	}

	takeDamage(amount) {
		this.health = Math.max(0, this.health - amount);

		if (this.health === 0) {
			this.model.visible = false;
		}

		return this.health;
	}
}

export { Character };