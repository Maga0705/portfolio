const kaart = L.map("kaart").setView([51.2172, 4.4211], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// mijn eigen icoon
const logo = L.icon({
	iconUrl: "images/logo-marker.svg",
	iconSize: [48, 48],
	iconAnchor: [24, 24],
	popupAnchor: [0, -26]
});

L.marker([51.2172, 4.4211], { icon: logo, alt: "Station Antwerpen-Centraal", title: "Station Antwerpen-Centraal" })
	.addTo(kaart)
	.bindPopup("Station Antwerpen-Centraal")
	.openPopup();
