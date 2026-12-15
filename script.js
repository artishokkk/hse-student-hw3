function initMap() {
  const mapBox = document.querySelector("#map");
  if (!mapBox) return;
  if (!window.ol) {
    mapBox.textContent = "Не удалось загрузить карту.";
    return;
  }
  const select = document.querySelector("#building");
  const caption = document.querySelector("#map-caption");
  const view = new ol.View({ center: ol.proj.fromLonLat([37.62, 55.75]), zoom: 10 });
  const map = new ol.Map({
    target: mapBox,
    layers: [new ol.layer.Tile({ source: new ol.source.OSM() })],
    view,
  });

  const points = buildings.map(building => ol.proj.fromLonLat(building.coords));
  const bounds = ol.extent.boundingExtent(points);
  const markers = [];

  function showBuilding(value) {
    select.value = value;
    markers.forEach((marker, index) => {
      marker.classList.toggle("selected", String(index) === value);
    });
    view.cancelAnimations();
    if (value === "") {
      view.fit(bounds, { padding: [40, 40, 40, 40] });
      caption.textContent = `На карте ${buildings.length} адресов. У корпусов с общим адресом одна метка.`;
    } else {
      view.animate({ center: points[value], zoom: 17, duration: 450 });
      caption.textContent = buildings[value].address;
    }
  }

  buildings.forEach((building, index) => {
    const value = String(index);
    select.add(new Option(building.address, value));
    const marker = document.createElement("button");
    marker.type = "button";
    marker.className = "map-marker";
    marker.title = building.address;
    marker.setAttribute("aria-label", building.address);
    marker.addEventListener("click", () => showBuilding(value));
    markers.push(marker);
    map.addOverlay(new ol.Overlay({
      element: marker,
      position: points[index],
      positioning: "center-center",
    }));
  });

  select.addEventListener("change", () => showBuilding(select.value));
  document.querySelector("#recenter").addEventListener("click", () => showBuilding(""));
  showBuilding("");
}

window.onload = function () {
  if (document.querySelector("#chat")) initChat();
  initMap();
  const canvas = document.querySelector("#study-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#edf2ff";
      ctx.fillRect(0, 0, 240, 90);
      ctx.strokeStyle = "#1641c8";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(14, 72);
      ctx.lineTo(72, 58);
      ctx.lineTo(132, 45);
      ctx.lineTo(185, 22);
      ctx.lineTo(226, 12);
      ctx.stroke();
    }
  }
  const dialog = document.querySelector("#tag-dialog");
  document.querySelector("#about-dialog")?.addEventListener("click", () => dialog?.showModal());
  const urgency = document.querySelector("#urgency");
  const urgencyValue = document.querySelector("#urgency-value");
  urgency?.addEventListener("input", () => {
    urgencyValue.value = `${urgency.value} из 5`;
  });
  const form = document.querySelector("#feedback-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [
      `Имя: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Телефон: ${data.get("phone") || "не указан"}`,
      `Удобная дата: ${data.get("date") || "не указана"}`,
      `Тема: ${data.get("topic")}`,
      `Срочность: ${data.get("urgency")} из 5`,
      `Способ ответа: ${data.get("reply")}`,
      "",
      String(data.get("message")),
    ];
    const subject = String(data.get("subject") || data.get("topic"));
    const body = lines.join("\n");
    if (data.get("copy")) navigator.clipboard?.writeText(body).catch(() => {});
    document.querySelector("#form-status").textContent =
      "Открываем почтовую программу. Проверьте письмо и отправьте его.";
    window.location.href = `mailto:aranmalyshev@edu.hse.ru?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  form?.addEventListener("reset", () => {
    setTimeout(() => {
      if (urgencyValue) urgencyValue.value = "3 из 5";
      document.querySelector("#form-status").textContent = "";
    }, 0);
  });
};
