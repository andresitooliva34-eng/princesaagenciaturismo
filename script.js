const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navDropdowns = [...mainNav.querySelectorAll(".nav-dropdown")];
const filterButtons = document.querySelectorAll(".filter-button");
const destinationCards = document.querySelectorAll("#excursiones .destination-card");
const tripDialog = document.querySelector("#trip-dialog");
const tripDialogClose = tripDialog.querySelector(".trip-dialog-close");
const tripDialogImageLink = document.querySelector("#trip-dialog-image-link");
const tripDialogImage = document.querySelector("#trip-dialog-image");
const tripDialogRegion = document.querySelector("#trip-dialog-region");
const tripDialogTitle = document.querySelector("#trip-dialog-title");
const tripDialogDescription = document.querySelector("#trip-dialog-description");
const tripDialogSchedule = document.querySelector("#trip-dialog-schedule");
const tripDialogIncludes = document.querySelector(".trip-dialog-includes");
const tripDialogWhatsapp = document.querySelector("#trip-dialog-whatsapp");
const excursionMapElement = document.querySelector("#excursion-map");
const mapDestinationNav = document.querySelector(".map-destination-nav");
const whatsappFloatIcon = document.querySelector(".whatsapp-float svg");
const whatsappConfig = {
	phone: "5493541556857",
	recipients: {
		jessi: "5493541556857",
		oficina: "5493541270735",
	},
	messages: {
		default: "Hola, quiero consultar por los servicios de Carmesí Viajes y Turismo.",
		educativos: "Hola, quiero consultar por los viajes educativos de Carmesí Viajes.",
		excursiones: "Hola, quiero recibir información sobre las excursiones disponibles.",
		nacionales: "Hola, quiero consultar por los viajes nacionales.",
		internacionales: "Hola, quiero información sobre los viajes internacionales.",
	},
};

const setWhatsappLink = (link) => {
	const destination = link.dataset.whatsappDestination;
	const category = link.dataset.whatsappCategory;
	const categoryMessage = category && whatsappConfig.messages[category]
		? whatsappConfig.messages[category]
		: whatsappConfig.messages.default;
	const message = destination
		? `${categoryMessage} Me interesa ${destination}.`
		: categoryMessage;
	const query = new URLSearchParams({ text: message });
	const phone = whatsappConfig.recipients[link.dataset.whatsappRecipient] || whatsappConfig.phone;
	link.href = `https://wa.me/${phone}?${query.toString()}`;
	link.target = "_blank";
	link.rel = "noopener noreferrer";
};

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
	setWhatsappLink(link);
});

document.querySelectorAll(".card-whatsapp").forEach((link) => {
	link.prepend(whatsappFloatIcon.cloneNode(true));
});

const mapRouteOrigin = "CCCA San Antonio de Arredondo, Córdoba";

document.querySelectorAll(".destination-card [data-map-route]").forEach((link) => {
	const card = link.closest(".destination-card");
	const destination = card.querySelector(".destination-info h3").textContent.trim();
	const query = new URLSearchParams({
		api: "1",
		origin: mapRouteOrigin,
		destination,
	});

	link.href = `https://www.google.com/maps/dir/?${query.toString()}`;
	link.target = "_blank";
	link.rel = "noopener noreferrer";
	link.setAttribute("aria-label", `Ver ruta de ${destination} en Google Maps`);
});

const openTripDialog = (card) => {
	const title = card.querySelector("h3").textContent.trim();
	const image = card.querySelector(".destination-photo img");
	const itinerary = card.querySelector(".trip-itinerary");
	const description = itinerary
		? [...itinerary.querySelectorAll("p")].map((paragraph) => paragraph.textContent.trim())
		: [card.querySelector(".destination-info > p:not(.card-kicker):not(.trip-details)").textContent.trim()];

	tripDialogImage.src = image.currentSrc || image.src;
	const fullPageImage = card.querySelector(".education-source")?.dataset.detailImage;
	tripDialogImageLink.href = fullPageImage
		? new URL(fullPageImage, document.baseURI).href
		: image.currentSrc || image.src;
	tripDialogImage.alt = image.alt;
	tripDialogRegion.textContent = card.querySelector(".card-kicker").textContent.trim();
	tripDialogTitle.textContent = title;
	tripDialogDescription.replaceChildren(...description.map((text) => {
		const paragraph = document.createElement("p");
		paragraph.textContent = text;
		return paragraph;
	}));
	tripDialogSchedule.textContent = card.querySelector(".trip-details").textContent.trim();
	tripDialogWhatsapp.dataset.whatsappCategory = card.dataset.whatsappCategory || "excursiones";
	tripDialogWhatsapp.dataset.whatsappDestination = title;
	const isEducational = card.dataset.whatsappCategory === "educativos";
	tripDialog.classList.toggle("is-educational", isEducational);
	tripDialogWhatsapp.textContent = isEducational
		? "CONSULTAR ESTE VIAJE EDUCATIVO POR WHATSAPP"
		: "CONSULTAR ESTA EXCURSIÓN POR WHATSAPP";
	tripDialogIncludes.textContent = isEducational
		? "Los recorridos y actividades se organizan según cada grupo. Consultá nivel educativo, fechas, traslados, entradas y servicios disponibles."
		: "Incluye traslado ida y vuelta y guía durante el recorrido. Consultá por entradas, comidas y actividades no incluidas.";
	setWhatsappLink(tripDialogWhatsapp);
	tripDialog.showModal();
};

document.querySelector("main").addEventListener("click", (event) => {
	const trigger = event.target.closest("[data-open-trip]");
	if (trigger) {
		event.preventDefault();
		openTripDialog(trigger.closest(".destination-card"));
	}
});

const showAllExcursions = () => {
	filterButtons.forEach((button) => {
		const isAllFilter = button.dataset.filter === "todos";
		button.classList.toggle("is-active", isAllFilter);
		button.setAttribute("aria-pressed", String(isAllFilter));
	});
	destinationCards.forEach((card) => card.classList.remove("is-hidden"));
};

const handleDestinationNavigation = (event) => {
	const link = event.target.closest('a[href^="#excursion-"]');
	if (link) {
		showAllExcursions();
	}
};

mainNav.addEventListener("click", (event) => {
	handleDestinationNavigation(event);
	const link = event.target.closest("a");
	if (!link) {
		return;
	}
	if (link.matches('a[href^="#excursion-"], a[href^="#educativo-"]')) {
		const destinationCard = document.getElementById(link.hash.slice(1));
		if (destinationCard) {
			event.preventDefault();
			openTripDialog(destinationCard);
		}
	}
	mainNav.querySelectorAll("details[open]").forEach((dropdown) => dropdown.removeAttribute("open"));
	menuToggle.setAttribute("aria-expanded", "false");
	menuToggle.setAttribute("aria-label", "Abrir menú");
	mainNav.classList.remove("is-open");
});

const desktopNavigation = window.matchMedia("(min-width: 761px)");

const closeNavDropdowns = () => {
	navDropdowns.forEach((navDropdown) => {
		navDropdown.querySelector("details").removeAttribute("open");
	});
};

navDropdowns.forEach((navDropdown) => {
	const details = navDropdown.querySelector("details");
	const summary = navDropdown.querySelector("summary");

	navDropdown.addEventListener("mouseenter", () => {
		if (!desktopNavigation.matches) {
			return;
		}
		navDropdowns.forEach((otherDropdown) => {
			if (otherDropdown !== navDropdown) {
				otherDropdown.querySelector("details").removeAttribute("open");
			}
		});
		details.setAttribute("open", "");
	});

	navDropdown.addEventListener("mouseleave", () => {
		if (desktopNavigation.matches) {
			details.removeAttribute("open");
		}
	});

	summary.addEventListener("click", (event) => {
		if (!desktopNavigation.matches) {
			event.preventDefault();
			details.toggleAttribute("open");
		}
	});
});

desktopNavigation.addEventListener("change", (event) => {
	if (!event.matches) {
		closeNavDropdowns();
	}
});

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape") {
		closeNavDropdowns();
	}
});
mapDestinationNav.addEventListener("click", handleDestinationNavigation);

const mapStatus = excursionMapElement.querySelector(".map-status");
if (!window.L) {
	mapStatus.textContent = "No se pudo cargar el mapa interactivo. Podés acceder a cada destino desde la lista.";
	console.error("No se pudo cargar Leaflet para mostrar el mapa de excursiones.");
} else {
	const map = L.map(excursionMapElement, {
		scrollWheelZoom: false,
		maxZoom: 15,
	}).setView([-31.35, -64.55], 7);
	const mapOrigin = [-31.728, -64.53];
	const routeColors = {
		traslasierra: "#9b493c",
		calamuchita: "#376f5e",
		punilla: "#b78338",
		norte: "#526c87",
	};
	const tileLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
		maxZoom: 19,
		attribution: 'Tiles &copy; Esri — Source: Esri, TomTom, Garmin, FAO, NOAA, USGS, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, and the GIS User Community',
	});
	tileLayer.addTo(map);
	tileLayer.on("load", () => {
		mapStatus.hidden = true;
	});
	tileLayer.on("tileerror", () => {
		mapStatus.hidden = false;
		mapStatus.textContent = "No se pudieron cargar algunos mapas base. Los marcadores y la lista siguen disponibles.";
	});
	L.control.scale({ imperial: false }).addTo(map);

	const createMapIcon = (isOrigin = false) => L.divIcon({
		className: `carmesi-map-marker${isOrigin ? " carmesi-map-origin" : ""}`,
		html: isOrigin ? "<span>C</span>" : "<span></span>",
		iconSize: isOrigin ? [30, 30] : [22, 22],
		iconAnchor: isOrigin ? [15, 38] : [11, 22],
		popupAnchor: isOrigin ? [0, -35] : [0, -20],
	});
	const originMarker = L.marker(mapOrigin, {
		icon: createMapIcon(true),
		title: "Agencia Carmesí · San Antonio de Arredondo",
		alt: "Punto de referencia Carmesí en San Antonio de Arredondo",
	}).addTo(map);
	originMarker.bindPopup("<strong class=\"map-popup-title\">Agencia Carmesí</strong><span class=\"map-popup-region\">Punto de referencia · San Antonio de Arredondo</span>");

	const mapTrips = [
		{ id: "excursion-mina-clavero", coordinates: [-31.72, -65.01], route: "traslasierra" },
		{ id: "excursion-circuito-brocheriano", coordinates: [-31.70, -65.02], route: "traslasierra" },
		{ id: "excursion-tuneles-pocho", coordinates: [-31.39, -65.42], route: "traslasierra" },
		{ id: "excursion-villa-rosas-nono", coordinates: [-31.88, -65.03], route: "traslasierra" },
		{ id: "excursion-cascada-achala", coordinates: [-31.62, -64.82], route: "traslasierra" },
		{ id: "excursion-cumbrecita-vgb", coordinates: [-31.93, -64.66], route: "calamuchita" },
		{ id: "excursion-villa-general-belgrano", coordinates: [-31.98, -64.56], route: "calamuchita" },
		{ id: "excursion-caroya-jesus-maria", coordinates: [-31.00, -64.09], route: "norte" },
		{ id: "excursion-dique-campo", coordinates: [-31.81, -64.56], route: "calamuchita" },
		{ id: "excursion-alta-gracia", coordinates: [-31.66, -64.43], route: "calamuchita" },
		{ id: "excursion-capilla-monte", coordinates: [-30.86, -64.53], route: "punilla" },
		{ id: "excursion-city-tour-san-antonio", coordinates: [-31.735, -64.535], route: "local" },
	];
	const mapBounds = L.latLngBounds([mapOrigin]);
	mapTrips.forEach(({ id, coordinates, route }) => {
		const card = document.getElementById(id);
		if (!card) {
			console.error(`No se encontró la ficha de excursión "${id}" para el mapa.`);
			return;
		}
		const title = card.querySelector("h3").textContent.trim();
		const region = card.querySelector(".card-kicker").textContent.trim();
		const popup = document.createElement("div");
		const popupTitle = document.createElement("strong");
		popupTitle.className = "map-popup-title";
		popupTitle.textContent = title;
		const popupRegion = document.createElement("span");
		popupRegion.className = "map-popup-region";
		popupRegion.textContent = region;
		const popupDescriptionLabel = document.createElement("strong");
		popupDescriptionLabel.className = "map-popup-description-label";
		popupDescriptionLabel.textContent = "¿Qué vas a hacer?";
		const popupDescription = document.createElement("span");
		popupDescription.className = "map-popup-description";
		popupDescription.textContent = card.querySelector(".destination-info > p:not(.card-kicker):not(.trip-details)").textContent.trim();
		const popupButton = document.createElement("button");
		popupButton.className = "map-popup-button";
		popupButton.type = "button";
		popupButton.dataset.mapTrip = id;
		popupButton.textContent = "Ver detalle e itinerario";
		popup.append(popupTitle, popupRegion, popupDescriptionLabel, popupDescription, popupButton);

		L.marker(coordinates, {
			icon: createMapIcon(),
			title,
			alt: `Excursión: ${title}`,
		}).addTo(map).bindPopup(popup);
		mapBounds.extend(coordinates);
	});

	const routeLines = [
		{
			color: routeColors.traslasierra,
			coordinates: [mapOrigin, [-31.62, -64.82], [-31.72, -65.01], [-31.70, -65.02], [-31.88, -65.03], [-31.95, -65.05]],
		},
		{
			color: routeColors.traslasierra,
			coordinates: [mapOrigin, [-31.60, -64.82], [-31.52, -65.10], [-31.39, -65.42]],
		},
		{
			color: routeColors.calamuchita,
			coordinates: [mapOrigin, [-31.66, -64.43], [-31.81, -64.56], [-31.90, -64.77], [-31.98, -64.56]],
		},
		{
			color: routeColors.punilla,
			coordinates: [mapOrigin, [-31.48, -64.50], [-31.25, -64.47], [-30.86, -64.53]],
		},
		{
			color: routeColors.norte,
			coordinates: [mapOrigin, [-31.36, -64.29], [-31.00, -64.09]],
		},
	];
	routeLines.forEach(({ color, coordinates }) => {
		L.polyline(coordinates, {
			color,
			weight: 3,
			opacity: 0.8,
			dashArray: "7 7",
		}).addTo(map);
		coordinates.forEach((coordinate) => mapBounds.extend(coordinate));
	});
	map.fitBounds(mapBounds, { padding: [28, 28], maxZoom: 8 });

	const legend = L.control({ position: "topright" });
	legend.onAdd = () => {
		const container = L.DomUtil.create("div", "map-legend");
		[
			["#9b493c", "Traslasierra"],
			["#376f5e", "Calamuchita"],
			["#b78338", "Punilla"],
			["#526c87", "Norte cordobés"],
		].forEach(([color, label]) => {
			const item = document.createElement("span");
			const swatch = document.createElement("i");
			swatch.style.backgroundColor = color;
			const text = document.createElement("span");
			text.textContent = label;
			item.append(swatch, text);
			container.append(item);
		});
		const agencyItem = document.createElement("span");
		const agencySwatch = document.createElement("i");
		agencySwatch.className = "map-legend-origin";
		const agencyLabel = document.createElement("span");
		agencyLabel.textContent = "Agencia Carmesí";
		agencyItem.append(agencySwatch, agencyLabel);
		container.append(agencyItem);
		return container;
	};
	legend.addTo(map);
	excursionMapElement.addEventListener("click", (event) => {
		const button = event.target.closest("[data-map-trip]");
		if (button) {
			const card = document.getElementById(button.dataset.mapTrip);
			if (card) {
				openTripDialog(card);
			}
		}
	});
}

tripDialogClose.addEventListener("click", () => tripDialog.close());
tripDialog.addEventListener("cancel", (event) => {
	event.preventDefault();
	tripDialog.close();
});
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && tripDialog.open) {
		event.preventDefault();
		tripDialog.close();
	}
});
tripDialog.addEventListener("click", (event) => {
	if (event.target === tripDialog) {
		tripDialog.close();
	}
});

const pageUrl = new URL(window.location.href);
pageUrl.hash = "";
const shareUrl = pageUrl.toString();

document.querySelectorAll("[data-share-whatsapp]").forEach((link) => {
	const title = link.dataset.shareTitle;
	const message = `Compartimos esta propuesta de ${title} de Carmesí Viajes y Turismo: ${shareUrl}`;
	link.href = `https://wa.me/?${new URLSearchParams({ text: message }).toString()}`;
	link.target = "_blank";
	link.rel = "noopener noreferrer";
});

document.querySelectorAll("[data-share-facebook]").forEach((link) => {
	link.href = `https://www.facebook.com/sharer/sharer.php?${new URLSearchParams({ u: shareUrl }).toString()}`;
	link.target = "_blank";
	link.rel = "noopener noreferrer";
});

menuToggle.addEventListener("click", () => {
	const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
	menuToggle.setAttribute("aria-expanded", String(!isExpanded));
	menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
	mainNav.classList.toggle("is-open", !isExpanded);
});

filterButtons.forEach((button) => {
	button.addEventListener("click", () => {
		const selectedFilter = button.dataset.filter;

		filterButtons.forEach((filterButton) => {
			const isSelected = filterButton === button;
			filterButton.classList.toggle("is-active", isSelected);
			filterButton.setAttribute("aria-pressed", String(isSelected));
		});

		destinationCards.forEach((card) => {
			const categories = card.dataset.category.split(" ");
			card.classList.toggle("is-hidden", selectedFilter !== "todos" && !categories.includes(selectedFilter));
		});
	});
});

const cursorTrail = document.querySelector(".cursor-trail");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (cursorTrail && !prefersReducedMotion.matches) {
	const maxParticles = 24;
	const minDistance = 13;
	const minInterval = 24;
	let previousX = 0;
	let previousY = 0;
	let lastSpawn = 0;

	window.addEventListener("pointermove", (event) => {
		if (event.pointerType !== "mouse") {
			return;
		}

		const distance = Math.hypot(event.clientX - previousX, event.clientY - previousY);
		const now = performance.now();
		if (distance < minDistance || now - lastSpawn < minInterval) {
			return;
		}

		previousX = event.clientX;
		previousY = event.clientY;
		lastSpawn = now;

		const sparkle = document.createElement("span");
		sparkle.className = `cursor-spark${Math.random() > 0.65 ? " is-soft" : ""}`;
		sparkle.textContent = Math.random() > 0.4 ? "✦" : "✧";
		sparkle.style.left = `${event.clientX}px`;
		sparkle.style.top = `${event.clientY}px`;
		sparkle.style.fontSize = `${Math.round(9 + Math.random() * 8)}px`;
		sparkle.style.setProperty("--spark-drift-x", `${Math.round((Math.random() - 0.5) * 28)}px`);
		sparkle.style.setProperty("--spark-drift-y", `${Math.round(-8 - Math.random() * 22)}px`);
		sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
		cursorTrail.append(sparkle);

		while (cursorTrail.childElementCount > maxParticles) {
			cursorTrail.firstElementChild.remove();
		}
	}, { passive: true });
}
