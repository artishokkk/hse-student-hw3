function initMap() {
  const mapBox = document.querySelector("#map");
  if (!mapBox) return;
  if (!window.ol) {
    mapBox.textContent = "Не удалось загрузить карту.";
    return;
  }
  const center = ol.proj.fromLonLat([37.633428, 55.761553]);
  const view = new ol.View({ center, zoom: 16 });
  const map = new ol.Map({
    target: mapBox,
    layers: [new ol.layer.Tile({ source: new ol.source.OSM() })],
    view,
  });
  const pin = document.querySelector("#pin");
  pin.hidden = false;
  map.addOverlay(new ol.Overlay({ element: pin, position: center, positioning: "bottom-center" }));
  const recenter = document.querySelector("#recenter");
  recenter.hidden = false;
  recenter.addEventListener("click", () => view.animate({ center, zoom: 16, duration: 400 }));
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
