// ASCII арт библиотека (превращает текст в стилизованные символы)
const asciiArtLibrary = {
    'A': '  A  \n A A \nAAAAA\nA   A\nA   A',
    'B': 'BBBB \nB   B\nBBBB \nB   B\nBBBB ',
    'C': ' CCC \nC   C\nC    \nC   C\n CCC ',
    'D': 'DDDD \nD   D\nD   D\nD   D\nDDDD ',
    'E': 'EEEEE\nE    \nEEE  \nE    \nEEEEE',
    'F': 'FFFFF\nF    \nFFF  \nF    \nF    ',
    'G': ' GGG \nG    \nG GGG\nG   G\n GGG ',
    'H': 'H   H\nH   H\nHHHHH\nH   H\nH   H',
    'I': 'IIIII\n  I  \n  I  \n  I  \nIIIII',
    'J': 'JJJJJ\n    J\n    J\nJ   J\n JJJ ',
    'K': 'K   K\nK  K \nKKK  \nK  K \nK   K',
    'L': 'L    \nL    \nL    \nL    \nLLLLL',
    'M': 'M   M\nMM MM\nM M M\nM   M\nM   M',
    'N': 'N   N\nNN  N\nN N N\nN  NN\nN   N',
    'O': ' OOO \nO   O\nO   O\nO   O\n OOO ',
    'P': 'PPPP \nP   P\nPPPP \nP    \nP    ',
    'Q': ' QQQ \nQ   Q\nQ   Q\nQ  Q \n QQ Q',
    'R': 'RRRR \nR   R\nRRRR \nR  R \nR   R',
    'S': ' SSS \nS    \n SSS \n    S\nSSSS ',
    'T': 'TTTTT\n  T  \n  T  \n  T  \n  T  ',
    'U': 'U   U\nU   U\nU   U\nU   U\n UUU ',
    'V': 'V   V\nV   V\n V V \n V V \n  V  ',
    'W': 'W   W\nW   W\nW W W\nWW WW\nW   W',
    'X': 'X   X\n X X \n  X  \n X X \nX   X',
    'Y': 'Y   Y\n Y Y \n  Y  \n  Y  \n  Y  ',
    'Z': 'ZZZZZ\n   Z \n  Z  \n Z   \nZZZZZ'
};

// Функция для преобразования текста в ASCII арт
function textToAsciiArt(text) {
    const upperText = text.toUpperCase();
    let result = '';
    const letters = upperText.split('');
    
    // Создаем 5 строк для каждой буквы
    for (let row = 0; row < 5; row++) {
        let line = '';
        for (let letter of letters) {
            if (asciiArtLibrary[letter]) {
                const letterLines = asciiArtLibrary[letter].split('\n');
                line += letterLines[row] + '  ';
            } else {
                // Если символ не найден, ставим пробелы
                line += '     ';
            }
        }
        result += line + '\n';
    }
    return result;
}

// Альтернативная простая версия (рисунки символами)
function getSimpleAsciiArt(text) {
    const styles = {
        'HELLO': `
  _    _   _____   _       _      _____  
 | |  | | |  ___| | |     | |    |  _  | 
 | |__| | | |___  | |     | |    | | | | 
 |  __  | |  ___| | |     | |    | | | | 
 | |  | | | |___  | |___  | |___ | |_| | 
 |_|  |_| |_____| |_____| |_____| \\___/  `,
        'ROCK': `
  _____    ___    _____   _  __  
 /  _  \\  / _ \\  /  _  \\ | |/ /  
 | | | | | / \\/  | | | | |   /   
 | | | | | |     | | | | |   \\   
 | |_| | | \\_/\\  | |_| | | |\\ \\  
 \\_____/  \\___/  \\_____/ |_| \\_\\ `,
        'SIMPLE': `
  _____   _       __    __   _       _____   _____  
 /  ___| | |      \\ \\  / /  | |     |  _  \\ |  _  | 
 \\ `--.  | |       \\ \\/ /   | |     | | | | | |/' | 
  `--. \\ | |        \\  /    | |     | | | | |  /| | 
 /\\__/ / | |___     /  \\    | |___  | |_| | \\ |_/ / 
 \\____/  |_____|   /_/\\_\\   |_____| |_____/  \\___/  `,
        'COOL': `
   ___    ___    ___    _____ 
  / __\\  / _ \\  / _ \\  |  _  |
 / /    | | | || | | | | |/' |
/ /___  | | | || | | | |  /| |
\\___/   \\_/ |_| \\_/ |_| \\_/ |_/
        `,
        'ASCII': `
     _        _____    _____   _     
    /_\\      /  __/   /  __/  | |    
   // \\\\     | |___   | |___   | |__  
  / ___ \\    \\___  \\  \\___  \\  | '_ \\ 
 /_/   \\_\\   _____) |  _____) | | | |
/_/     \\_\\  |_____/  |_____/  |_| |_|
        `
    };
    
    const upperText = text.toUpperCase();
    return styles[upperText] || `ASCII Art для "${text}" в разработке...\nПопробуйте: HELLO, ROCK, SIMPLE, COOL, ASCII`;
}

// Генерация и отображение арта
function generateArt() {
    const userText = document.getElementById('userText').value.trim();
    const outputElement = document.getElementById('asciiOutput');
    
    if (userText === '') {
        outputElement.textContent = '⚠️ Введите текст для генерации!';
        return;
    }
    
    if (userText.length > 10) {
        outputElement.textContent = '⚠️ Слишком длинный текст (максимум 10 символов для качества арта)';
        return;
    }
    
    // Используем простую версию для демонстрации
    const art = getSimpleAsciiArt(userText);
    outputElement.textContent = art;
    
    // Добавляем эффект "печати" (анимация)
    outputElement.style.opacity = '0';
    setTimeout(() => {
        outputElement.style.opacity = '1';
        outputElement.style.transition = 'opacity 0.3s';
    }, 10);
}

// Копирование в буфер обмена
async function copyToClipboard() {
    const asciiText = document.getElementById('asciiOutput').textContent;
    
    if (asciiText === 'Здесь появится ваш ASCII-арт...' || asciiText.includes('⚠️')) {
        alert('Сначала сгенерируйте арт!');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(asciiText);
        
        // Визуальная обратная связь
        const copyBtn = document.getElementById('copyBtn');
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ Скопировано!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    } catch (err) {
        alert('Не удалось скопировать. Попробуйте вручную.');
    }
}

// Обработчики событий
document.getElementById('generateBtn').addEventListener('click', generateArt);
document.getElementById('copyBtn').addEventListener('click', copyToClipboard);

// Генерация при нажатии Enter
document.getElementById('userText').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateArt();
    }
});

// Примеры кнопок
document.querySelectorAll('.example-buttons button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const text = e.target.getAttribute('data-text');
        document.getElementById('userText').value = text;
        generateArt();
    });
});

// Приветствие в консоли для разработчиков
console.log('%c✨ ASCII Art Studio готов к работе! ✨', 'color: #764ba2; font-size: 16px; font-weight: bold;');
console.log('Попробуйте ввести HELLO, ROCK или COOL!');