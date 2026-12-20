
<!DOCTYPE html>
<html lang="tg">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tajik AI Assistant</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 20px;
      font-family: Arial, sans-serif;
      background: #101827;
      color: white;
      text-align: center;
    }

    header {
      padding: 25px 10px;
      background: #1e293b;
      border-radius: 15px;
    }

    h1 {
      color: #60a5fa;
    }

    main {
      max-width: 600px;
      margin: 35px auto;
    }

    .chat {
      background: #1e293b;
      padding: 25px;
      border-radius: 15px;
    }

    input {
      width: 100%;
      padding: 15px;
      margin: 15px 0;
      border: none;
      border-radius: 10px;
      font-size: 16px;
    }

    button {
      padding: 13px 25px;
      background: #2563eb;
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 16px;
      cursor: pointer;
    }

    button:active {
      background: #1d4ed8;
    }

    #answer {
      margin-top: 20px;
      line-height: 1.7;
      overflow-wrap: anywhere;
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
      <p>Ман ёвари таҷрибавии тоҷикӣ ҳастам.</p>
      <p>Саволи худро нависед:</p>

      <input
        id="question"
        type="text"
        placeholder="Масалан: Тоҷикистон чӣ гуна давлат аст?"
      >

      <br>

      <button onclick="askAI()">Фиристодан</button>

      <div id="answer"></div>
    </div>
  </main>

  <script>
    
<script>
async function askAI() {
  const question = document.getElementById("question").value.trim();
  const answer = document.getElementById("answer");

  if (!question) {
    answer.innerText = "Лутфан савол нависед.";
    return;
  }

  answer.innerText = "Интизор шавед...";

  try {
    const response = await fetch(
      "https://tiny-queen-fe75.umedkholmurod00.workers.dev/",
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({question})
      }
    );

    const data = await response.json();

    if (!response.ok) throw new Error(data.error);

    answer.innerText = data.answer;
  } catch (error) {
    answer.innerText = "Хато: " + error.message;
  }
}
</script>

  </script>

</body>
</html>
