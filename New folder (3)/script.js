const words = {
    easy: [
        { word: "Apple", meaning: "تفاحة", example: "I eat an apple every day." },
        { word: "Book", meaning: "كتاب", example: "She reads a book in the evening." },
        { word: "Car", meaning: "سيارة", example: "My car is blue." },
        { word: "Dog", meaning: "كلب", example: "The dog is barking loudly." },
        { word: "Elephant", meaning: "فيل", example: "The elephant is the largest land animal." },
        { word: "Fish", meaning: "سمكة", example: "He caught a big fish." },
        { word: "Guitar", meaning: "جيتار", example: "She plays the guitar beautifully." },
        { word: "House", meaning: "منزل", example: "They live in a big house." },
        { word: "Ice", meaning: "ثلج", example: "The ice is melting." },
        { word: "Juice", meaning: "عصير", example: "I drink orange juice every morning." }
    ],
    medium: [
        { word: "Journey", meaning: "رحلة", example: "The journey was long but exciting." },
        { word: "Knowledge", meaning: "معرفة", example: "Knowledge is power." },
        { word: "Laughter", meaning: "ضحك", example: "Her laughter is contagious." },
        { word: "Mountain", meaning: "جبل", example: "They climbed the mountain together." },
        { word: "Nature", meaning: "طبيعة", example: "Nature is beautiful in spring." },
        { word: "Ocean", meaning: "محيط", example: "The ocean waves are calming." },
        { word: "Poetry", meaning: "شعر", example: "He writes beautiful poetry." },
        { word: "Quality", meaning: "جودة", example: "The quality of the product is excellent." },
        { word: "Respect", meaning: "احترام", example: "We should show respect to everyone." },
        { word: "Sunshine", meaning: "أشعة الشمس", example: "Sunshine makes me happy." }
    ],
    hard: [
        { word: "Meticulous", meaning: "دقيق جداً", example: "She is meticulous in her work." },
        { word: "Ambiguous", meaning: "غامض", example: "The instructions were ambiguous." },
        { word: "Consequence", meaning: "عاقبة", example: "Every action has a consequence." },
        { word: "Perseverance", meaning: "مثابرة", example: "Success requires perseverance." },
        { word: "Exquisite", meaning: "رائع/متقن", example: "The painting is exquisite." },
        { word: "Cognitive", meaning: "معرفي", example: "Cognitive skills are important for learning." },
        { word: "Resilient", meaning: "مرن/قوي", example: "She is resilient in hard times." },
        { word: "Intricate", meaning: "معقد", example: "The design is intricate." },
        { word: "Obsolete", meaning: "قديم/منتهي الصلاحية", example: "This technology is obsolete." },
        { word: "Eloquent", meaning: "فصيح", example: "He gave an eloquent speech." }
    ]
};

// عناصر الصفحة
const levelSelect = document.getElementById("level");
const wordBox = document.getElementById("word");
const meaningBox = document.getElementById("meaning");
const exampleBox = document.getElementById("example");
const newWordBtn = document.getElementById("newWordBtn");
const speakBtn = document.getElementById("speakBtn");
const slowSpeakBtn = document.getElementById("slowSpeakBtn");

let currentWord = ""; // لتخزين آخر كلمة معروضة

// دالة تعرض كلمة جديدة
function showNewWord() {
    const level = levelSelect.value; // المستوى المختار
    const wordsList = words[level]; // المصفوفة المناسبة
    const randomIndex = Math.floor(Math.random() * wordsList.length);
    const wordData = wordsList[randomIndex];

    currentWord = wordData.word; // حفظ الكلمة الحالية
    wordBox.textContent = wordData.word;
    meaningBox.textContent = "📖 المعنى: " + wordData.meaning;
    exampleBox.textContent = "✏️ مثال: " + wordData.example;
}

// دالة للنطق العادي
function speakWord() {
    if (currentWord) {
        const utterance = new SpeechSynthesisUtterance(currentWord);
        utterance.lang = "en-US"; 
        utterance.rate = 1; // السرعة العادية
        speechSynthesis.speak(utterance);
    } else {
        alert("اضغط على 'كلمة جديدة' أولاً!");
    }
}

// دالة للنطق البطيء
function speakWordSlow() {
    if (currentWord) {
        const utterance = new SpeechSynthesisUtterance(currentWord);
        utterance.lang = "en-US"; 
        utterance.rate = 0.6; // سرعة أبطأ
        speechSynthesis.speak(utterance);
    } else {
        alert("اضغط على 'كلمة جديدة' أولاً!");
    }
}

// عند الضغط على الأزرار
newWordBtn.addEventListener("click", showNewWord);
speakBtn.addEventListener("click", speakWord);
slowSpeakBtn.addEventListener("click", speakWordSlow);