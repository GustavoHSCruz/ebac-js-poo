class Customer {
	#value;
	constructor() {
		this.#value = Math.random() * 50 + 1;
	}

	pay(value) {
		this.#value -= value.toFixed(2);
		document.getElementById("customerValue").innerText = (this.#value.toFixed(2)).toString().replace('.', ',');
	}

	get value() {
		return this.#value;
	}
}

class ParkingMeter {
	#change;
	#time;

	constructor(customer) {
		this.#change = 0;
		this.#time = 0;
		this.customer = customer;
	}

	insertCoin(event) {

		event.preventDefault();

		const valueInserted = parseFloat(document.getElementById("moneyInput").value);
		if (isNaN(valueInserted) || valueInserted <= 0) {
			alert("Insira um valor válido.");
			return;
		}

		if (valueInserted < 1) {
			alert("Valor insuficiente")
			return;
		}

		if (valueInserted > this.customer.value) {
			alert("Saldo insuficiente");
			return;
		}

		if (valueInserted >= 1 && valueInserted <= 1.74) {
			this.#time += 30;
			this.#change += valueInserted - 1;

			document.getElementById("change").innerText = (this.#change.toFixed(2)).toString().replace('.', ',');
			document.getElementById("availableTime").innerText = `${this.#time} minutos`;
		}

		if (valueInserted >= 1.75 && valueInserted <= 1.99) {
			this.#time += 60
			this.#change += valueInserted - 1.75;

			document.getElementById("change").innerText = (this.#change.toFixed(2)).toString().replace('.', ',');
			document.getElementById("availableTime").innerText = `${this.#time} minutos`;
		}

		if (valueInserted >= 2) {
			this.#time += 120
			this.#change += valueInserted - 2;

			document.getElementById("change").innerText = (this.#change.toFixed(2)).toString().replace('.', ',');
			document.getElementById("availableTime").innerText = `${this.#time} minutos`;
		}

		this.customer.pay(valueInserted);
	}
}

const customer = new Customer();
const parkingMeter = new ParkingMeter(customer);

window.onload = function () {
	document.getElementById("customerValue").innerText = (customer.value.toFixed(2)).toString().replace('.', ',');
}
