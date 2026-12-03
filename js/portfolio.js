const melding = document.getElementById("melding");
const lijst = document.getElementById("projecten");
const sjabloon = document.getElementById("sjabloon-project");

fetch("json/projecten.json")
	.then(response => {
		if (response.ok) {
			return response.json();
		} else {
			return Promise.reject(response.status);
		}
	})
	.then(data => {
		if (data.projecten.length === 0) {
			melding.textContent = "Er staan nog geen projecten online.";
			return;
		}
		melding.textContent = "";

		for (const project of data.projecten) {
			const kaartje = sjabloon.content.cloneNode(true);
			kaartje.querySelector('[data-veld="titel"]').textContent = project.titel;
			kaartje.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;
			kaartje.querySelector('[data-veld="afbeelding"]').src = project.afbeelding;
			kaartje.querySelector('[data-veld="afbeelding"]').alt = project.alt;
			kaartje.querySelector('[data-veld="link-afbeelding"]').href = project.link;
			const link = kaartje.querySelector('[data-veld="link"]');
			link.href = project.link;
			link.textContent = "Meer over " + project.titel;
			lijst.append(kaartje);
		}
	})
	.catch(fout => {
		melding.textContent = "De projecten konden niet geladen worden. Probeer het later opnieuw.";
		console.error("Fout bij het ophalen: " + fout);
	});
