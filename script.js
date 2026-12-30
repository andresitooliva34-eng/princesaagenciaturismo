const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const bouncingTitles = document.querySelectorAll(".bouncing-title");

bouncingTitles.forEach((title) => {
	const originalText = title.textContent.trim();
	title.setAttribute("aria-label", originalText);
	title.textContent = "";

	let letterIndex = 0;
	Array.from(originalText).forEach((character) => {
		if (character === " ") {
			const space = document.createElement("span");
			space.className = "bounce-space";
			space.setAttribute("aria-hidden", "true");
			title.append(space);
			return;
		}

		const letter = document.createElement("span");
		letter.className = "bounce-letter";
		letter.textContent = character;
		letter.setAttribute("aria-hidden", "true");
		letter.style.setProperty("--letter-index", letterIndex);
		title.append(letter);
		letterIndex += 1;
	});
});
const navDropdowns = [...mainNav.querySelectorAll(".nav-dropdown")];
const filterButtons = document.querySelectorAll(".filter-button");
const destinationCards = document.querySelectorAll("#excursiones .destination-card");
const excursionOrder = [
	"excursion-city-tour-san-antonio",
	"excursion-dique-campo",
	"excursion-circuito-brocheriano",
	"excursion-observatorio-bosque-alegre",
	"excursion-alta-gracia",
	"excursion-cascada-achala",
	"excursion-tuneles-pocho",
	"excursion-villa-general-belgrano",
	"excursion-cumbrecita-vgb",
	"excursion-capilla-monte",
	"excursion-caroya-jesus-maria",
	"excursion-villa-rosas-nono",
	"excursion-mar-ansenuza",
	"excursion-playa-hippies",
	"excursion-torre-alicia",
];
const excursionGrid = document.querySelector("#excursiones .destination-grid");
if (excursionGrid) {
	excursionOrder.forEach((id) => {
		const card = document.getElementById(id);
		if (card) excursionGrid.append(card);
	});
}
const educationCards = document.querySelectorAll(".education-grid .education-card");
const tripDialog = document.querySelector("#trip-dialog");
const tripDialogClose = tripDialog.querySelector(".trip-dialog-close");
const tripDialogImageLink = document.querySelector("#trip-dialog-image-link");
const tripDialogImage = document.querySelector("#trip-dialog-image");
const tripDialogRegion = document.querySelector("#trip-dialog-region");
const tripDialogTitle = document.querySelector("#trip-dialog-title");
const tripDialogOverviewSection = document.querySelector("#trip-dialog-overview-section");
const tripDialogOverviewTitle = document.querySelector("#trip-dialog-overview-title");
const tripDialogOverview = document.querySelector("#trip-dialog-overview");
const tripDialogItinerarySection = document.querySelector("#trip-dialog-itinerary-section");
const tripDialogItineraryTitle = document.querySelector("#trip-dialog-itinerary-title");
const tripDialogTimeline = document.querySelector("#trip-dialog-timeline");
const tripDialogServicesSection = document.querySelector("#trip-dialog-services-section");
const tripDialogIncludes = document.querySelector("#trip-dialog-includes");
const tripDialogExcludes = document.querySelector("#trip-dialog-excludes");
const tripDialogServiceNotes = document.querySelector("#trip-dialog-service-notes");
const tripDialogPhotoPack = document.querySelector("#trip-dialog-photo-pack");
const tripDialogPhotoGrid = document.querySelector("#trip-dialog-photo-grid");
const tripDialogWhatsapp = document.querySelector("#trip-dialog-whatsapp");
const tripDialogWhatsappLabel = document.querySelector("#trip-dialog-whatsapp-label");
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
		hero: "Hola, vi los destinos que dejan huella y quiero descubrir opciones para mi próximo viaje. ¿Me comparten información y fechas disponibles?",
		educativos: "Hola, quiero consultar por los viajes educativos de Carmesí Viajes.",
		excursiones: "Hola, quiero recibir información sobre las excursiones disponibles.",
		nacionales: "Hola, quiero consultar por los viajes nacionales.",
		internacionales: "Hola, quiero información sobre los viajes internacionales.",
	},
};

const setWhatsappLink = (link, messageOverride) => {
	const destination = link.dataset.whatsappDestination;
	const category = link.dataset.whatsappCategory;
	const categoryMessage = category && whatsappConfig.messages[category]
		? whatsappConfig.messages[category]
		: whatsappConfig.messages.default;
	const message = messageOverride || link.dataset.whatsappMessage || (destination
		? `${categoryMessage} Me interesa ${destination}.`
		: categoryMessage);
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

const flyerViewer = document.querySelector("#flyer-viewer");
const flyerViewerImage = flyerViewer?.querySelector(".flyer-viewer-image");
document.querySelectorAll(".flyer-card").forEach((card) => {
	const image = card.querySelector(".flyer-image-button img");
	const title = card.querySelector("h4")?.textContent.trim();
	const whatsapp = card.querySelector("[data-whatsapp-link]");
	if (whatsapp && title) {
		const prefix = whatsapp.dataset.whatsappCategory === "internacionales" ? "al viaje a" : (card.closest(".flyer-events") ? "al viaje de" : "al viaje a");
		whatsapp.dataset.whatsappMessage = `Hola, quisiera consultar por ${prefix} ${title}.`;
		setWhatsappLink(whatsapp);
	}
	card.querySelector("[data-flyer-open]")?.addEventListener("click", () => {
		if (!image || !flyerViewer || !flyerViewerImage) return;
		flyerViewerImage.src = image.currentSrc || image.src;
		flyerViewerImage.alt = image.alt;
		flyerViewer.showModal();
	});
});
flyerViewer?.querySelector(".flyer-viewer-close")?.addEventListener("click", () => flyerViewer.close());
flyerViewer?.addEventListener("click", (event) => {
	if (event.target === flyerViewer) flyerViewer.close();
});
flyerViewer?.addEventListener("close", () => {
	if (flyerViewerImage) flyerViewerImage.removeAttribute("src");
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

const enhanceFlipCard = (card, actionLabel) => {
	const photo = card.querySelector(".destination-photo");
	const info = card.querySelector(".destination-info");
	const image = photo.querySelector("img");
	const educationSource = card.querySelector(".education-source");
	const title = info.querySelector("h3");
	const description = [...info.querySelectorAll(":scope > p:not(.card-kicker):not(.trip-details)")]
		.map((paragraph) => paragraph.textContent.trim())
		.join(" ");
	const flipContainer = document.createElement("div");
	const front = document.createElement("div");
	const frontCopy = document.createElement("div");
	const frontKicker = document.createElement("p");
	const frontTitle = document.createElement("h3");
	const frontDescription = document.createElement("p");
	const showDetails = document.createElement("button");
	const backButton = document.createElement("button");
	const photoFrame = document.createElement("div");

	flipContainer.className = "destination-card-flipper";
	front.className = "destination-card-front";
	frontCopy.className = "destination-card-front-copy";
	frontKicker.className = "card-kicker";
	frontKicker.textContent = info.querySelector(".card-kicker").textContent.trim();
	frontTitle.textContent = title.textContent.trim();
	frontDescription.textContent = description;
	showDetails.className = "destination-flip-trigger";
	showDetails.type = "button";
	showDetails.dataset.cardFlip = "back";
	showDetails.setAttribute("aria-label", `${card.classList.contains("education-card") ? "Ver ejes temáticos" : actionLabel}: ${title.textContent.trim()}`);
	showDetails.innerHTML = card.classList.contains("education-card")
		? 'Ejes temáticos <span aria-hidden="true">↓</span>'
		: `${actionLabel} <span aria-hidden="true">→</span>`;
	backButton.className = "destination-flip-back";
	backButton.type = "button";
	backButton.dataset.cardFlip = "front";
	backButton.innerHTML = '<span aria-hidden="true">←</span> Volver a la foto';
	photoFrame.className = photo.className;
	photoFrame.append(...photo.childNodes);
	photo.replaceWith(photoFrame);
	if (card.classList.contains("education-card")) {
		const brochureButton = info.querySelector('button.trip-detail-button[data-open-trip]');
		if (brochureButton) {
			const backProposalButton = brochureButton.cloneNode(true);
			backProposalButton.className = "trip-detail-button education-back-proposal";
			backProposalButton.textContent = "";
			backProposalButton.insertAdjacentHTML("afterbegin", 'Itinerario y propuesta <span aria-hidden="true">↗</span>');
			brochureButton.before(backProposalButton);
			brochureButton.className = "education-photo-brochure-button";
			photoFrame.append(brochureButton);
		}
	}
	info.style.setProperty("--card-photo", `url("${image.currentSrc || image.src}")`);
	info.prepend(backButton);

	frontCopy.append(frontKicker, frontTitle, frontDescription);
	if (card.classList.contains("education-card")) {
		showDetails.classList.add("education-photo-axes-button");
		photoFrame.append(showDetails);
	} else {
		frontCopy.append(showDetails);
	}
	front.append(photoFrame, frontCopy);
	if (card.classList.contains("education-card")) {
		photoFrame.addEventListener("click", (event) => {
			if (!event.target.closest("button, a")) {
				setCardFace(true);
				backButton.focus();
			}
		});
	}
	front.setAttribute("aria-hidden", "false");
	info.setAttribute("aria-hidden", "true");
	info.inert = true;
	flipContainer.append(front, info);
	card.replaceChildren(flipContainer);
	if (educationSource) {
		card.append(educationSource);
	}
	card.classList.add("has-flip-card");

	const setCardFace = (showBack) => {
		card.classList.toggle("is-flipped", showBack);
		front.setAttribute("aria-hidden", String(showBack));
		info.setAttribute("aria-hidden", String(!showBack));
		front.inert = showBack;
		info.inert = !showBack;
	};

	showDetails.addEventListener("click", () => {
		setCardFace(true);
		backButton.focus();
	});
	backButton.addEventListener("click", () => {
		setCardFace(false);
		showDetails.focus();
	});
	card.addEventListener("pointerenter", (event) => {
		if (event.pointerType === "mouse") {
			setCardFace(true);
		}
	});
	card.addEventListener("pointerleave", (event) => {
		if (event.pointerType === "mouse" && !card.contains(document.activeElement)) {
			setCardFace(false);
		}
	});
	card.addEventListener("focusout", (event) => {
		if (!card.contains(event.relatedTarget) && !card.matches(":hover")) {
			setCardFace(false);
		}
	});
};

destinationCards.forEach((card) => enhanceFlipCard(card, "Descubrir excursión"));
educationCards.forEach((card) => enhanceFlipCard(card, "Explorar ejes temáticos"));

const createTripIcon = (name) => {
	const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
	svg.classList.add("trip-dialog-icon");
	svg.setAttribute("aria-hidden", "true");
	svg.setAttribute("focusable", "false");
	svg.setAttribute("viewBox", "0 0 24 24");
	use.setAttribute("href", `#trip-icon-${name}`);
	svg.append(use);
	return svg;
};

const appendOverviewItem = (label, value, icon) => {
	const item = document.createElement("li");
	const iconElement = createTripIcon(icon);
	const copy = document.createElement("span");
	const labelElement = document.createElement("span");
	const valueElement = document.createElement("strong");
	item.className = "trip-dialog-overview-item";
	copy.className = "trip-dialog-overview-copy";
	labelElement.className = "trip-dialog-overview-label";
	valueElement.className = "trip-dialog-overview-value";
	labelElement.textContent = label;
	valueElement.textContent = value;
	copy.append(labelElement, valueElement);
	item.append(iconElement, copy);
	tripDialogOverview.append(item);
};

const parseTripTimes = (detailsText) => {
	const departure = detailsText.match(/Salida\s*(\d{1,2}:\d{2})/i);
	const returnTime = detailsText.match(/Regreso\s*(\d{1,2}:\d{2})(\s*aprox(?:imadamente)?\.?)?/i);
	return { departure, returnTime };
};

const getDuration = (departure, returnTime) => {
	if (!departure || !returnTime) {
		return "";
	}
	const toMinutes = (time) => {
		const [hours, minutes] = time.split(":").map(Number);
		return hours * 60 + minutes;
	};
	const totalMinutes = (toMinutes(returnTime[1]) - toMinutes(departure[1]) + 1440) % 1440;
	if (!totalMinutes) {
		return "";
	}
	const hours = Math.floor(totalMinutes / 60);
	const minutes = totalMinutes % 60;
	return `${hours ? `${hours} h` : ""}${minutes ? `${hours ? " " : ""}${minutes} min` : ""}`;
};

const renderTripOverview = (title, detailsText, isEducational) => {
	tripDialogOverview.replaceChildren();
	if (!isEducational) {
		appendOverviewItem("Destino", title, "pin");
		const { departure, returnTime } = parseTripTimes(detailsText);
		if (departure) appendOverviewItem("Salida", `${departure[1]} hs`, "clock");
		if (returnTime) appendOverviewItem("Regreso", `${returnTime[1]} hs${returnTime[2] ? " · aprox." : ""}`, "clock");
		const duration = getDuration(departure, returnTime);
		if (duration) appendOverviewItem("Duración", duration, "clock");
		tripDialogOverviewSection.hidden = tripDialogOverview.childElementCount === 0;
		return { departure, returnTime };
	}
	tripDialogOverviewTitle.textContent = isEducational ? "Datos de la propuesta" : "Datos de la salida";
	appendOverviewItem("Destino", title, "pin");
	if (isEducational) {
		if (detailsText) {
			appendOverviewItem("Organización", detailsText, "book");
		}
		tripDialogOverviewSection.hidden = tripDialogOverview.childElementCount === 0;
		return { departure: null, returnTime: null };
	}
	const { departure, returnTime } = parseTripTimes(detailsText);
	if (departure) {
		appendOverviewItem("Salida", `${departure[1]} hs`, "clock");
	}
	if (returnTime) {
		appendOverviewItem("Regreso", `${returnTime[1]} hs${returnTime[2] ? " · aprox." : ""}`, "clock");
	}
	const duration = getDuration(departure, returnTime);
	if (duration) {
		appendOverviewItem("Duración calculada", duration, "clock");
	}
	tripDialogOverviewSection.hidden = tripDialogOverview.childElementCount === 0;
	return { departure, returnTime };
};

const getItineraryTiming = (text) => {
	const exactTime = text.match(/\d{1,2}:\d{2}(?:\s*hs?)?/i);
	if (exactTime) {
		return exactTime[0];
	}
	const timeOfDay = text.match(/durante la mañana|por la mañana|al mediodía|durante la tarde|por la tarde|a la tarde|durante la noche|por la noche/i);
	return timeOfDay ? timeOfDay[0] : "";
};

const getItineraryTitle = (text, isEducational) => {
	if (isEducational) {
		if (/alternativas?|opciones?|figuran|opcional/i.test(text)) {
			return "Alternativas del folleto";
		}
		if (/consult|fechas?|disponibilidad|coordina|confirm/i.test(text)) {
			return "Coordinación previa";
		}
		if (/objetivos?|combinar|elección|personaliza/i.test(text)) {
			return "Diseño de la propuesta";
		}
		if (/visita|visit|recorre|recorrido|conocer|propone|contempla|ofrece/i.test(text)) {
			return "Visitas y contenidos";
		}
		return "Propuesta";
	}
	if (/tiempo libre/i.test(text)) {
		return "Tiempo libre";
	}
	if (/almuerz/i.test(text)) {
		return "Almuerzo";
	}
	if (/parada/i.test(text)) {
		return "Parada";
	}
	if (/visit|visita|conocer/i.test(text)) {
		return "Visita";
	}
	if (/finalizamos|finaliza|termina/i.test(text)) {
		return "Cierre del recorrido";
	}
	if (/recorri|recorrido|viajamos|continuamos|seguimos/i.test(text)) {
		return "Recorrido";
	}
	return "Actividad";
};

const appendTimelineItem = (time, title, description, isEndpoint = false, isEducational = false) => {
	const item = document.createElement("li");
	const timeElement = document.createElement("span");
	const marker = document.createElement("span");
	const copy = document.createElement("div");
	const heading = document.createElement("h4");
	const paragraph = document.createElement("p");
	item.className = `trip-dialog-timeline-item${isEducational ? " propuesta-item" : " excursion-item"}${isEndpoint ? " is-endpoint" : ""}${isEducational ? " is-educational" : ""}`;
	timeElement.className = "trip-dialog-timeline-time";
	marker.className = "trip-dialog-timeline-marker";
	marker.setAttribute("aria-hidden", "true");
	copy.className = "trip-dialog-timeline-copy";
	timeElement.textContent = time;
	heading.textContent = title;
	paragraph.textContent = description;
	if (description === "¡Vos elegís los contenidos, nosotros diseñamos el recorrido!") {
		paragraph.className = "trip-dialog-timeline-callout";
	}
	copy.append(heading, paragraph);
	item.append(timeElement, marker, copy);
	tripDialogTimeline.append(item);
};

const renderTripTimeline = (itinerary, times, isEducational) => {
	tripDialogTimeline.replaceChildren();
	tripDialogItineraryTitle.textContent = isEducational ? "Propuestas del folleto" : "Itinerario";
	const paragraphs = itinerary ? [...itinerary.querySelectorAll("p")] : [];
	if (!isEducational) {
		paragraphs.forEach((paragraph) => {
			let text = paragraph.textContent.trim();
			if (!text) return;
			const hasRecommendations = /incluye|no incluye|recomendamos|llevar/i.test(text);
			const iconName = hasRecommendations ? "info" : /salida|regreso|horario/i.test(text) ? "clock" : /visita|visitamos|llegamos|vamos|estaremos|pasamos|recorremos|paramos/i.test(text) ? "pin" : "book";
			text = text
				.replace(/\b(?:no\s+incluye|incluye)\s*:\s*[^.]+\.?/gi, "")
				.replace(/\brecomendamos\s+llevar\s*:?\s*/gi, "Recomendaciones: ")
				.replace(/\s{2,}/g, " ")
				.trim();
			if (!text) return;
			const item = document.createElement("li");
			const copy = document.createElement("p");
			item.className = "trip-dialog-route-item";
			copy.className = "trip-dialog-route-copy";
			const emphasisPattern = /(\b(?:salida|regreso)\b[^.]*?\b\d{1,2}:\d{2}(?:\s*hs)?|\brecomendaciones:)/gi;
			let lastIndex = 0;
			for (const match of text.matchAll(emphasisPattern)) {
				copy.append(document.createTextNode(text.slice(lastIndex, match.index)));
				const strong = document.createElement("strong");
				strong.textContent = match[0];
				copy.append(strong);
				lastIndex = match.index + match[0].length;
			}
			copy.append(document.createTextNode(text.slice(lastIndex)));
			item.append(createTripIcon(iconName), copy);
			tripDialogTimeline.append(item);
		});
		tripDialogItinerarySection.hidden = tripDialogTimeline.childElementCount === 0;
		return;
	}
	if (times.departure) {
		appendTimelineItem(`${times.departure[1]} hs`, "Salida", `Horario de salida informado: ${times.departure[1]}.`, true);
	}
	paragraphs.forEach((paragraph) => {
		const text = paragraph.textContent.trim();
		if (text) {
			appendTimelineItem(isEducational ? "" : getItineraryTiming(text), getItineraryTitle(text, isEducational), text, false, isEducational);
		}
	});
	if (isEducational) {
		appendTimelineItem(
			"",
			"Almuerzos",
			"Almuerzo opcional. Los costos se consultan en el día.",
			false,
			true,
		);
	}
	if (times.returnTime) {
		const returnLabel = `${times.returnTime[1]} hs${times.returnTime[2] ? " · aprox." : ""}`;
		appendTimelineItem(returnLabel, "Regreso", `Horario de regreso informado: ${returnLabel}`, true);
	}
	tripDialogItinerarySection.hidden = tripDialogTimeline.childElementCount === 0;
};

const parseServices = (card, tripDetails, includeItineraryServices) => {
	const serviceRows = tripDetails ? [...tripDetails.querySelectorAll(".trip-details-row")] : [];
	const serviceText = serviceRows.length > 1
		? serviceRows.slice(1).map((row) => row.textContent.trim()).join(" · ")
		: tripDetails?.textContent.trim() || "";
	const included = [];
	const excluded = [];
	const notes = [];
	const addUnique = (list, value) => {
		const normalized = value.toLocaleLowerCase().replace(/[.,;:!?]/g, "").trim();
		if (value && !list.some((item) => item.toLocaleLowerCase().replace(/[.,;:!?]/g, "").trim() === normalized)) {
			list.push(value);
		}
	};
	const classifyService = (text, includeServices = true) => {
		const segment = text.trim();
		if (!segment) {
			return;
		}
		if (/no\s+incluye(?:n)?\b/i.test(segment)) {
			addUnique(excluded, segment);
		} else if (/no\s+(?:(?:est[aá]|est[aá]n)\s+)?incluid[oa]s?|no\s+se\s+incluye/i.test(segment)) {
			addUnique(excluded, segment);
		} else if (includeServices && /incluid[oa]s?|incluye(?:n)?/i.test(segment)) {
			addUnique(included, segment);
		} else if (includeServices && /opcional|consult[aá]|sujeto|sujeta/i.test(segment)) {
			addUnique(notes, segment);
		}
	};
	serviceText.split(/[.;·]/).forEach((segment) => classifyService(segment));
	if (!excluded.length && includeItineraryServices) {
		const itinerary = card.querySelector(".trip-itinerary");
		if (itinerary) {
			[...itinerary.querySelectorAll("p")].forEach((paragraph) => {
				paragraph.textContent.split(/[.;·]/).forEach((segment) => classifyService(segment, false));
			});
		}
	}
	return { included, excluded, notes };
};

const renderServiceList = (list, services, iconName, fallback) => {
	list.replaceChildren();
	const items = services.length ? services : [fallback];
	items.forEach((service) => {
		const item = document.createElement("li");
		const text = document.createElement("span");
		item.className = `trip-dialog-service-item${services.length ? "" : " is-unreported"}`;
		text.textContent = service;
		item.append(createTripIcon(services.length ? iconName : "info"), text);
		list.append(item);
	});
};

const renderTripServices = (card, tripDetails, isEducational) => {
	if (isEducational) {
		tripDialogServicesSection.hidden = true;
		return;
	}
	const services = parseServices(card, tripDetails, !isEducational);
	const fallback = isEducational
		? "No detallado en esta propuesta."
		: "No especificado en la información disponible.";
	renderServiceList(tripDialogIncludes, services.included, "check", fallback);
	renderServiceList(tripDialogExcludes, services.excluded, "cross", fallback);
	tripDialogServiceNotes.replaceChildren();
	const educationalChecklist = isEducational
		? ["Equipo de mate", "Proyector solar", "Ropa cómoda", "Campera liviana", "Ropa para el río"]
		: [];
	tripDialogServiceNotes.hidden = services.notes.length === 0 && educationalChecklist.length === 0;
	if (!tripDialogServiceNotes.hidden) {
		const label = document.createElement("strong");
		label.textContent = "A tener en cuenta";
		tripDialogServiceNotes.append(label);
		if (services.notes.length) {
			const text = document.createElement("span");
			text.textContent = services.notes.join(" · ");
			tripDialogServiceNotes.append(text);
		}
		if (educationalChecklist.length) {
			const list = document.createElement("ul");
			educationalChecklist.forEach((itemText) => {
				const item = document.createElement("li");
				item.textContent = itemText;
				list.append(item);
			});
			tripDialogServiceNotes.append(list);
		}
	}
	tripDialogServicesSection.hidden = false;
};

const educationalPhotoPacks = {
	"educativo-cordoba": [
		{ src: "img/educativos/cordoba/cordoba.jpeg", alt: "Estudiantes recorriendo Córdoba" },
		{ src: "img/educativos/cordoba/cordoba4.jpeg", alt: "Grupo escolar frente al monumento AMO CBA" },
		{ src: "img/educativos/cordoba/capuchinos.jpg", alt: "Iglesia de los Capuchinos" },
		{ src: "img/educativos/cordoba/catedral.jpg", alt: "Catedral de Córdoba" },
		{ src: "img/educativos/cordoba/kempes.jpeg", alt: "Estadio Kempes" },
		{ src: "img/educativos/cordoba/museocordoba.jpeg", alt: "Estudiantes en un museo de Córdoba" },
		{ src: "img/educativos/cordoba/parque biodiversidad.jpg", alt: "Parque de la Biodiversidad" },
		{ src: "img/educativos/cordoba/Manzana-Jesuíta.jpg", alt: "Manzana Jesuítica" },
		{ src: "img/educativos/cordoba/Museo-Sobremonte-01-1.jpg", alt: "Museo Marqués de Sobremonte" },
		{ src: "img/educativos/cordoba/buen pastor.jpg", alt: "Paseo del Buen Pastor" },
		{ src: "img/educativos/cordoba/ciencias naturales.jpg", alt: "Museo de Ciencias Naturales" },
		{ src: "img/educativos/cordoba/compania de jesus.jpg", alt: "Compañía de Jesús" },
		{ src: "img/educativos/cordoba/museo de zoologia.jpg", alt: "Museo de Zoología" },
		{ src: "img/educativos/cordoba/museozoo.jpg", alt: "Museo Zoo" },
		{ src: "img/educativos/cordoba/paseo nueva andalucia.jpg", alt: "Paseo Nueva Andalucía" },
		{ src: "img/educativos/cordoba/plaza san martin.jpg", alt: "Plaza San Martín" },
		{ src: "img/educativos/cordoba/plaza-cielo-tierra-42.jpg", alt: "Museo Cielo y Tierra" },
		{ src: "img/educativos/cordoba/reserva natural san martin.jpg", alt: "Reserva Natural Urbana San Martín" },
		{ src: "img/educativos/cordoba/WhatsApp Image 2026-12-10 at 11.08.13 AM.jpeg", alt: "Experiencia educativa en Córdoba" },
		{ src: "img/educativos/cordoba/WhatsApp Image 2026-12-10 at 11.09.23 AM.jpeg", alt: "Grupo escolar recorriendo Córdoba" },
	],
	"educativo-punilla": [
		{ src: "img/portada viajes educativos/capilla del monte3.jfif", alt: "Capilla del Monte y Valle de Punilla" },
		{ src: "img/educativos/punilla/IMG_20251016_091156336_MFNR.jpg", alt: "Paisaje educativo de Punilla" },
		{ src: "img/educativos/punilla/IMG_20251016_092425849_MFNR.jpg", alt: "Salida educativa por Punilla" },
		{ src: "img/educativos/punilla/IMG_20251016_092426658_MFNR.jpg", alt: "Grupo recorriendo Punilla" },
		{ src: "img/educativos/cordoba/paseo nueva andalucia.jpg", alt: "Paisaje de Punilla" },
	],
	"educativo-paravachasca-calamuchita": [
		{ src: "img/portada viajes educativos/Valle de Calamuchita, Provincia de Córdoba_.jfif", alt: "Valle de Calamuchita" },
		{ src: "img/fotos deportadas/07_villa_general_belgrano.jpg", alt: "Villa General Belgrano" },
		{ src: "img/fotos deportadas/08_alta_gracia.jpg", alt: "Alta Gracia" },
	],
	"educativo-norte": [
		{ src: "img/portada viajes educativos/marchiquita.jfif", alt: "Laguna Mar Chiquita y Ansenuza" },
		{ src: "img/educativos/norte/IMG_20190309_123856360_HDR.jpg", alt: "Paisaje del norte cordobés" },
		{ src: "img/educativos/norte/IMG_20190309_124141398_HDR.jpg", alt: "Recorrido educativo en el norte" },
		{ src: "img/educativos/norte/IMG_20190309_125329430.jpg", alt: "Cerro Colorado" },
		{ src: "img/educativos/norte/IMG_20190309_125338761.jpg", alt: "Paisaje y patrimonio del norte" },
		{ src: "img/educativos/norte/IMG_20190309_125354324.jpg", alt: "Paisaje cultural del norte" },
		{ src: "img/educativos/norte/IMG_20190309_125408487.jpg", alt: "Recorrido por el norte cordobés" },
		{ src: "img/educativos/norte/IMG_20190309_125422219.jpg", alt: "Entorno natural del norte" },
		{ src: "img/educativos/norte/IMG_20190309_125427654.jpg", alt: "Patrimonio del norte" },
		{ src: "img/educativos/norte/IMG_20190309_132344495_HDR.jpg", alt: "Paisaje serrano del norte" },
		{ src: "img/educativos/norte/IMG_20190309_173431394.jpg", alt: "Salida educativa por el norte" },
		{ src: "img/educativos/norte/IMG_20190309_180810539.jpg", alt: "Cerro Colorado" },
		{ src: "img/educativos/norte/IMG_20190309_193756863.jpg", alt: "Paisaje natural del norte" },
		{ src: "img/educativos/norte/FB_IMG_1552344921137.jpg", alt: "Patrimonio cultural del norte" },
		{ src: "img/educativos/norte/FB_IMG_1552344943583.jpg", alt: "Recorrido histórico del norte" },
		{ src: "img/educativos/mar chiquita/marchiquita.jpeg", alt: "Cartel de Miramar de Ansenuza" },
		{ src: "img/educativos/mar chiquita/marchiquita2.jpeg", alt: "Grupo de estudiantes en la costa de Ansenuza" },
	],
	"educativo-campamentos": [
		{ src: "img/portada viajes educativos/Villa General Belgrano 📍.jfif", alt: "Villa General Belgrano" },
		{ src: "img/Excursiones/villa gral belgrano/villagrlabelgrano2.jpeg", alt: "Villa General Belgrano" },
		{ src: "img/fotos de portada excusiones/villa general belgrano.jfif", alt: "Villa General Belgrano" },
	],
	"educativo-nacionales": [
		{ src: "img/imagenes principales/Argentina, Patagônia_ Geleira Perito Moreno.jfif", alt: "Paisaje nacional argentino" },
		{ src: "img/imagenes principales/europa%20dos.jfif", alt: "Destino nacional e internacional" },
	],
	"educativo-peques": [
		{ src: "img/educativos/para los mas peques/IMG_20200119_143227.jpg", alt: "Experiencia educativa para niños" },
		{ src: "img/educativos/para los mas peques/IMG_20200119_143233.jpg", alt: "Actividad para los más pequeños" },
		{ src: "img/educativos/para los mas peques/IMG_20200119_143253.jpg", alt: "Salida educativa infantil" },
		{ src: "img/educativos/para los mas peques/IMG_20200119_143308.jpg", alt: "Aprendizaje y juego" },
		{ src: "img/educativos/para los mas peques/IMG_20200119_143315.jpg", alt: "Experiencia educativa infantil" },
		{ src: "img/educativos/para los mas peques/IMG_20200119_143321.jpg", alt: "Conociendo animales" },
		{ src: "img/educativos/para los mas peques/IMG_20200119_143325.jpg", alt: "Actividad grupal para niños" },
	],
	"educativo-traslasierra": [
		{ src: "img/educativos/translasierra/TRASLASIEERRA HISTORIA GEOLOGIA Y PAISAJE.jpeg", alt: "Traslasierra: historia, geología y paisajes serranos" },
		{ src: "img/fotos deportadas/02_circuito_brocheriano.jpg", alt: "Circuito educativo por Traslasierra" },
		{ src: "img/fotos deportadas/03_los_tuneles_y_valle_de_pocho.jpg", alt: "Los Túneles de Taninga" },
		{ src: "img/fotos deportadas/04_villa_de_las_rosas_y_rio_nono.jpg", alt: "Nono y Villa de Las Rosas" },
	],
};

const renderTripPhotoPack = (card, isEducational) => {
	const photos = isEducational ? educationalPhotoPacks[card.id] || [] : [];
	tripDialogPhotoGrid.replaceChildren();
	tripDialogPhotoPack.hidden = photos.length === 0;
	photos.forEach(({ src, alt }) => {
		const link = document.createElement("a");
		const image = document.createElement("img");
		const imageUrl = new URL(src, document.baseURI).href;
		link.className = "trip-dialog-photo-link";
		link.href = imageUrl;
		link.target = "_blank";
		link.rel = "noopener noreferrer";
		link.setAttribute("aria-label", `Abrir foto: ${alt}`);
		image.src = imageUrl;
		image.alt = alt;
		image.loading = "lazy";
		image.decoding = "async";
		link.append(image);
		tripDialogPhotoGrid.append(link);
	});
};

const openTripDialog = (card) => {
	const title = card.querySelector("h3").textContent.trim();
	const image = card.querySelector(".destination-photo img");
	const itinerary = card.querySelector(".trip-itinerary");
	const isEducational = card.dataset.whatsappCategory === "educativos";

	tripDialogImage.src = image.currentSrc || image.src;
	const fullPageImage = card.querySelector(".education-source")?.dataset.detailImage;
	tripDialogImageLink.href = fullPageImage
		? new URL(fullPageImage, document.baseURI).href
		: image.currentSrc || image.src;
	tripDialogImage.alt = image.alt;
	tripDialogRegion.textContent = card.querySelector(".card-kicker").textContent.trim();
	tripDialogTitle.textContent = title;
	const tripDetails = card.querySelector(".trip-details");
	tripDialogOverviewSection.hidden = !isEducational;
	tripDialogItinerarySection.hidden = true;
	tripDialogServicesSection.hidden = !isEducational;
	const detailsText = tripDetails?.textContent.trim() || "";
	const times = renderTripOverview(title, detailsText, isEducational);
	renderTripTimeline(itinerary, times, isEducational);
	renderTripServices(card, tripDetails, isEducational);
	renderTripPhotoPack(card, isEducational);
	tripDialogWhatsapp.dataset.whatsappCategory = card.dataset.whatsappCategory || "excursiones";
	tripDialogWhatsapp.dataset.whatsappDestination = title;
	tripDialog.classList.toggle("is-educational", isEducational);
	tripDialog.setAttribute("aria-describedby", "trip-dialog-overview");
	tripDialogWhatsappLabel.textContent = "Consultar disponibilidad y precios";
	setWhatsappLink(tripDialogWhatsapp);
	tripDialog.classList.remove("is-closing");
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
	const isModalTrigger = link.matches('a[href^="#excursion-"], a[href^="#educativo-"]');
	if (isModalTrigger) {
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
	if (!isModalTrigger && link.hash && link.hash.length > 1 && link.target !== "_blank" && !link.hasAttribute("data-whatsapp-link")) {
		const targetSection = document.getElementById(link.hash.slice(1));
		if (targetSection) {
			event.preventDefault();
			link.blur();
			if (targetSection.matches("details")) {
				targetSection.open = true;
			}
			window.requestAnimationFrame(() => {
				targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
				if (window.history?.replaceState) {
					window.history.replaceState(null, "", link.hash);
				}
			});
		}
	}
});

mainNav.querySelectorAll(".nav-subdropdown > summary").forEach((subSummary) => {
	subSummary.addEventListener("click", () => {
		const currentSub = subSummary.parentElement;
		const willOpen = !currentSub.hasAttribute("open");
		if (willOpen) {
			mainNav.querySelectorAll(".nav-subdropdown[open]").forEach((otherSub) => {
				if (otherSub !== currentSub) {
					otherSub.removeAttribute("open");
				}
			});
		}
	});
});

const desktopNavigation = window.matchMedia("(min-width: 1241px)");

const closeNavDropdowns = () => {
	navDropdowns.forEach((navDropdown) => {
		navDropdown.querySelector("details").removeAttribute("open");
	});
	mainNav.querySelectorAll(".nav-subdropdown[open]").forEach((subDropdown) => {
		subDropdown.removeAttribute("open");
	});
};

document.addEventListener("click", (event) => {
	if (!mainNav.contains(event.target)) {
		closeNavDropdowns();
		if (mainNav.contains(document.activeElement)) {
			document.activeElement.blur();
		}
	}
});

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

const initializeExcursionMap = () => {
	const mapStatus = excursionMapElement.querySelector(".map-status");
	if (!window.L) {
	mapStatus.textContent = "No se pudo cargar el mapa interactivo. Podés acceder a cada destino desde la lista.";
		console.error("No se pudo cargar Leaflet para mostrar el mapa de excursiones.");
		return;
	}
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
		{ id: "excursion-city-tour-san-antonio", coordinates: [-31.735, -64.535], route: "local" },
		{ id: "excursion-dique-campo", coordinates: [-31.81, -64.56], route: "calamuchita" },
		{ id: "excursion-circuito-brocheriano", coordinates: [-31.70, -65.02], route: "traslasierra" },
		{ id: "excursion-observatorio-bosque-alegre", coordinates: [-31.60, -64.55], route: "paravachasca" },
		{ id: "excursion-alta-gracia", coordinates: [-31.66, -64.43], route: "calamuchita" },
		{ id: "excursion-cascada-achala", coordinates: [-31.62, -64.82], route: "traslasierra" },
		{ id: "excursion-tuneles-pocho", coordinates: [-31.39, -65.42], route: "traslasierra" },
		{ id: "excursion-villa-general-belgrano", coordinates: [-31.98, -64.56], route: "calamuchita" },
		{ id: "excursion-cumbrecita-vgb", coordinates: [-31.93, -64.66], route: "calamuchita" },
		{ id: "excursion-capilla-monte", coordinates: [-30.86, -64.53], route: "punilla" },
		{ id: "excursion-caroya-jesus-maria", coordinates: [-31.00, -64.09], route: "norte" },
		{ id: "excursion-villa-rosas-nono", coordinates: [-31.88, -65.03], route: "traslasierra" },
		{ id: "excursion-mar-ansenuza", coordinates: [-30.75, -62.60], route: "norte" },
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
};

const loadExcursionMap = () => {
	if (excursionMapElement.dataset.loading === "true") return;
	excursionMapElement.dataset.loading = "true";
	const stylesheet = document.createElement("link");
	stylesheet.rel = "stylesheet";
	stylesheet.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
	stylesheet.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
	stylesheet.crossOrigin = "";
	const script = document.createElement("script");
	script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
	script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
	script.crossOrigin = "";
	script.onload = initializeExcursionMap;
	const showMapError = () => {
		const mapStatus = excursionMapElement.querySelector(".map-status");
		mapStatus.textContent = "No se pudo cargar el mapa interactivo.";
	};
	script.onerror = showMapError;
	stylesheet.onload = () => document.head.append(script);
	stylesheet.onerror = showMapError;
	document.head.append(stylesheet);
};

if ("IntersectionObserver" in window) {
	const mapObserver = new IntersectionObserver((entries) => {
		if (entries.some((entry) => entry.isIntersecting)) {
			mapObserver.disconnect();
			loadExcursionMap();
		}
	}, { rootMargin: "400px" });
	mapObserver.observe(excursionMapElement);
} else {
	window.addEventListener("load", loadExcursionMap, { once: true });
}

const closeTripDialog = () => {
	if (!tripDialog.open || tripDialog.classList.contains("is-closing")) {
		return;
	}
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		tripDialog.close();
		return;
	}
	tripDialog.classList.add("is-closing");
	const finishClosing = (event) => {
		if (event.target !== tripDialog || event.animationName !== "trip-dialog-exit") {
			return;
		}
		tripDialog.removeEventListener("animationend", finishClosing);
		tripDialog.classList.remove("is-closing");
		tripDialog.close();
	};
	tripDialog.addEventListener("animationend", finishClosing);
};

tripDialogClose.addEventListener("click", closeTripDialog);
tripDialog.addEventListener("cancel", (event) => {
	event.preventDefault();
	closeTripDialog();
});
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && tripDialog.open) {
		event.preventDefault();
		closeTripDialog();
	}
});
tripDialog.addEventListener("click", (event) => {
	if (event.target === tripDialog) {
		closeTripDialog();
	}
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

document.addEventListener("DOMContentLoaded", () => {
	const whatsappIcon = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 3a13 13 0 0 0-11 20l-2 6 6-2a13 13 0 1 0 7-24zm0 23a10 10 0 0 1-5-1.3l-.4-.2-3.8 1 1-3.7-.3-.4A10 10 0 1 1 16 26zm5.6-7.6c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1.1 1.1-1.1 2.6 1.1 3 1.3 3.2c.1.2 2.2 3.3 5.3 4.6.7.3 1.3.5 1.8.7.7.2 1.4.2 1.9.1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3z"/></svg>';
	document.querySelectorAll("#excursiones .card-whatsapp").forEach((link) => {
		link.innerHTML = whatsappIcon + "<span>Consultar por WhatsApp</span>";
	});

	const blueRate = document.querySelector("#usd-blue-rate");
	const cardRate = document.querySelector("#usd-card-rate");
	const updatedLabel = document.querySelector("#usd-updated");
	const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 2 });
	const loadExchangeRates = async () => {
		if (!blueRate || !cardRate) return;
		try {
			const [blueResponse, cardResponse] = await Promise.all([
				fetch("https://dolarapi.com/v1/dolares/blue"),
				fetch("https://dolarapi.com/v1/dolares/tarjeta")
			]);
			if (!blueResponse.ok || !cardResponse.ok) throw new Error("Cotizaciones no disponibles");
			const [blue, card] = await Promise.all([blueResponse.json(), cardResponse.json()]);
			const formatRate = (quote) => `Compra ${money.format(quote.compra)} · Venta ${money.format(quote.venta)}`;
			blueRate.textContent = formatRate(blue);
			cardRate.textContent = formatRate(card);
			const timestamps = [blue.fechaActualizacion, card.fechaActualizacion].filter(Boolean).map((value) => new Date(value)).filter((date) => !Number.isNaN(date.getTime()));
			const latest = timestamps.sort((a, b) => b - a)[0];
			if (updatedLabel) updatedLabel.textContent = latest ? `Actualizado ${new Intl.DateTimeFormat("es-AR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Argentina/Buenos_Aires" }).format(latest)}` : "Cotización de referencia";
		} catch {
			blueRate.textContent = "No disponible";
			cardRate.textContent = "No disponible";
			if (updatedLabel) updatedLabel.textContent = "No se pudo actualizar";
		}
	};
	loadExchangeRates();
	window.setInterval(loadExchangeRates, 3 * 60 * 60 * 1000);

	const hero = document.querySelector(".hero-section");
	if (!hero) {
		return;
	}

	const heroWhatsappLink = hero.querySelector(".hero-actions .button-whatsapp");
	const heroImage = hero.querySelector(".hero-image");
	const heroVideo = hero.querySelector(".hero-bg-video");
	const videoSource = heroVideo?.querySelector("source[data-src]");
	const setHeroPoster = () => {
		if (heroImage?.currentSrc && heroVideo) {
			heroVideo.poster = heroImage.currentSrc;
		}
	};
	setHeroPoster();
	heroImage?.addEventListener("load", setHeroPoster, { once: true });
	const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
	const isSmallScreen = window.matchMedia("(max-width: 700px)").matches;

	if (videoSource && !isSmallScreen && !connection?.saveData && !prefersReducedMotion.matches) {
		const startHeroVideo = () => window.setTimeout(() => {
			videoSource.src = videoSource.dataset.src;
			videoSource.removeAttribute("data-src");
			heroVideo.load();
			heroVideo.play().catch(() => {});
		}, 1800);
		if (document.readyState === "complete") {
			startHeroVideo();
		} else {
			window.addEventListener("load", startHeroVideo, { once: true });
		}
	}

	if (heroWhatsappLink) {
		heroWhatsappLink.addEventListener("click", () => {
			setWhatsappLink(heroWhatsappLink, whatsappConfig.messages.hero);
		});
	}

	if (prefersReducedMotion.matches) {
		return;
	}

	hero.classList.add("is-entering");

	if (heroImage) {
		let animationFramePending = false;
		window.addEventListener("scroll", () => {
			if (animationFramePending) {
				return;
			}

			animationFramePending = true;
			window.requestAnimationFrame(() => {
				const offset = Math.min(window.scrollY * 0.025, 12);
				heroImage.style.setProperty("--hero-parallax-y", `${offset}px`);
				animationFramePending = false;
			});
		}, { passive: true });
	}
});
