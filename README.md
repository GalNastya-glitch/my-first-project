# my-first-project
html
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ASCII Art Studio | Превращаем текст в искусство</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>🎨 ASCII Art Studio</h1>
            <p class="tagline">Превратите текст в искусство с помощью символов</p>
        </header>

        <main>
            <div class="input-section">
                <label for="userText">Ваш текст:</label>
                <input type="text" id="userText" placeholder="Например: HELLO" maxlength="20">
                <button id="generateBtn">✨ Сгенерировать ASCII-арт</button>
            </div>

            <div class="output-section">
                <label>Результат:</label>
                <pre id="asciiOutput" class="ascii-art">Здесь появится ваш ASCII-арт...</pre>
                <button id="copyBtn" class="secondary">📋 Скопировать в буфер</button>
            </div>

            <div class="examples-section">
                <p>⭐ Попробуйте:</p>
                <div class="example-buttons">
                    <button data-text="HELLO">HELLO</button>
                    <button data-text="ROCK">ROCK</button>
                    <button data-text="SIMPLE">SIMPLE</button>
                    <button data-text="COOL">COOL</button>
                </div>
            </div>
        </main>

        <footer>
            <p>Проект для портфолио — демонстрация HTML, CSS, JavaScript и Git</p>
        </footer>
    </div>

    <script src="script.js"></script>
</body>
</html>
