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
      "Корпус на карте находится на Мясницкой, 20.",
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
  const words = text.toLowerCase().replaceAll("ё", "е").split(/[^а-яa-z]+/);
  const topic = topics.find(item => item.words.some(word => words.includes(word.replaceAll("ё", "е"))));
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

  form.addEventListener("submit", event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, true);
    input.value = "";
    input.focus();
    setTimeout(() => addMessage(getReply(text), false), 600);
  });
}
