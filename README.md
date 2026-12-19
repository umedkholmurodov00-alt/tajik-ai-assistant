# tajik-ai-assistant
An open-source AI assistant for the Tajik language.

<!DOCTYPE html>
<html lang="tg">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tajik AI Assistant</title>
<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #101827;
  color: white;
  text-align: center;
}
header {
  padding: 25px;
  background: #1e293b;
}
h1 { color: #60a5fa; }
main {
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
}
.chat {
  background: #1e293b;
  padding: 25px;
  border-radius: 15px;
}
input {
  width: 90%;
  padding: 15px;
  border-radius: 10px;
  border: none;
  margin: 15px 0;
}
button {
  padding: 13px 25px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
}
#answer {
  margin-top: 20px;
  line-height: 1.7;
}
</style>
</head>
<body>
<header>
  <h1>🇹🇯 Tajik AI Assistant</h1>
  <p>Ёвари зеҳни сунъии тоҷикӣ</p>
</header>
<main>
  <div class="chat">
    <h2>Салом! 👋</h2>
    <p>Ба ман саволи худро нависед.</p>
    <input id="question" placeholder="Саволи шумо...">
    <br>
    <button onclick="askAI()">Фиристодан</button>
    <div id="answer"></div>
  </div>
</main>
<script>
function askAI() {
  const q = document.getElementById("question").value;
  const answer = document.getElementById("answer");
  if (!q.trim()) {
    answer.innerText = "Лутфан савол нависед.";
    return;
  }
  answer.innerText =
    "Саволи шумо қабул шуд: " + q +
    ". Пайвасти AI дар қадами оянда илова мешавад.";
}
</script>
</body>
</html>
