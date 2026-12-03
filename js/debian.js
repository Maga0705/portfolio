const melding = document.getElementById("melding");
const lijst = document.getElementById("versies");
const sjabloon = document.getElementById("sjabloon-versie");

fetch("https://endoflife.date/api/v1/products/debian")
	.then(response => {
		if (response.ok) {
			return response.json();
		} else {
			return Promise.reject(response.status);
		}
	})
	.then(data => {
		const versies = data.result.releases.slice(0, 4);
		if (versies.length === 0) {
			melding.textContent = "Er zijn geen versies gevonden.";
			return;
		}
		melding.textContent = "";

		for (const versie of versies) {
			const kaartje = sjabloon.content.cloneNode(true);
			const steun = kaartje.querySelector('[data-veld="steun"]');
			kaartje.querySelector('[data-veld="naam"]').textContent = "Debian " + versie.label;
			kaartje.querySelector('[data-veld="uitgave"]').textContent = "Laatste uitgave: " + versie.latest.name;
			if (versie.isEol) {
				steun.textContent = "Krijgt geen updates meer sinds " + versie.eolFrom + ".";
			} else {
				steun.textContent = "Krijgt nog updates tot " + versie.eolFrom + ".";
			}
			lijst.append(kaartje);
		}
	})
	.catch(fout => {
		melding.textContent = "De gegevens over Debian konden niet geladen worden. Probeer het later opnieuw.";
		console.error("Fout bij het ophalen: " + fout);
	});
