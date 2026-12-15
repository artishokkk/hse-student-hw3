const topics = [
  {
    words: ["привет", "здравствуй", "здравствуйте", "ку"],
    answers: ["Привет! Как дела?", "Привет! Что интересует в Вышке?"],
  },
  {
    words: ["учёба", "учёбу", "учишься", "пары", "занятия", "вшэ"],
    answers: [
      "Я учусь в Вышке. Сейчас на веб-программировании разбираем JavaScript.",
      "Мне больше всего нравятся семинары, где мы пишем код и сразу видим результат.",
    ],
  },
  {
    words: ["кампус", "корпус", "адрес", "карта", "метро"],
    answers: [
      "У Вышки несколько площадок в Москве. Например, МИЭМ находится на Таллинской, 34.",
      "До корпуса на Мясницкой можно дойти от метро «Лубянка».",
    ],
  },
  {
    words: ["проект", "сайт", "код", "javascript"],
    answers: [
      "Сначала у меня были две HTML-страницы. Потом я добавил стили, карту и этот чат.",
      "Для карты я использовал OpenLayers, а для чата хватило обычного JavaScript.",
    ],
  },
  {
    words: ["спасибо", "благодарю"],
    answers: ["Пожалуйста!", "Рад, что помог!"],
  },
];

function getReply(text) {
  const words = text
    .toLowerCase()
    .replaceAll("ё", "е")
    .split(/[^а-яa-z]+/);
  const topic = topics.find((item) =>
    item.words.some((word) => words.includes(word.replaceAll("ё", "е"))),
  );
  if (!topic) return "Такой вопрос лучше отправить через форму обратной связи.";
  const index = Math.floor(Math.random() * topic.answers.length);
  return topic.answers[index];
}

function initChat() {
  const messages = document.querySelector("#messages");
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#chat-text");

  function addMessage(content, mine) {
    const bubble = document.createElement("div");
    bubble.className = mine ? "bubble mine" : "bubble";
    bubble.append(content);
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, true);
    input.value = "";
    input.focus();
    setTimeout(() => addMessage(getReply(text), false), 600);
  });

  initVoice(addMessage);
}

function initVoice(addMessage) {
  const record = document.querySelector("#record");
  const status = document.querySelector("#voice-status");
  const preview = document.querySelector("#preview");
  const player = preview.querySelector("audio");
  let recorder;

  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    record.hidden = true;
    status.textContent = "Запись голоса недоступна в этом браузере.";
    return;
  }

  function releaseMic(stream) {
    stream.getTracks().forEach((track) => track.stop());
  }

  record.addEventListener("click", async () => {
    record.disabled = true;
    if (recorder?.state === "recording") {
      recorder.stop();
      return;
    }

    let stream;
    status.textContent = "Запрашиваю доступ к микрофону…";
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recorder = new MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      recorder.onstop = () => {
        releaseMic(stream);
        record.disabled = false;
        record.textContent = "Записать голосовое";
        if (!chunks.length) {
          status.textContent = "Запись пустая. Попробуйте ещё раз.";
          return;
        }
        const audio = new Blob(chunks, { type: chunks[0].type });
        player.src = URL.createObjectURL(audio);
        status.textContent = "Запись готова";
        record.hidden = true;
        preview.hidden = false;
      };
      recorder.start();
      record.textContent = "Остановить запись";
      status.textContent = "Идёт запись…";
    } catch (error) {
      if (stream) releaseMic(stream);
      status.textContent =
        error.name === "NotAllowedError"
          ? "Нет разрешения на запись с микрофона."
          : "Микрофон недоступен.";
    }
    record.disabled = false;
  });

  function closePreview() {
    player.pause();
    player.removeAttribute("src");
    player.load();
    preview.hidden = true;
    record.hidden = false;
    status.textContent = "";
  }

  document.querySelector("#discard").addEventListener("click", () => {
    URL.revokeObjectURL(player.src);
    closePreview();
  });

  document.querySelector("#send-voice").addEventListener("click", () => {
    const audio = new Audio(player.src);
    audio.controls = true;
    audio.setAttribute("aria-label", "Голосовое сообщение");
    addMessage(audio, true);
    closePreview();
    addMessage("Голосовое получил! На вопросы могу ответить только по тексту.", false);
  });

  window.addEventListener("pagehide", () => {
    if (recorder) releaseMic(recorder.stream);
  });
}
