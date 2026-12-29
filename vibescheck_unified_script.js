/* ==========================================================================
   VIBESCHECK UNIFIED JAVASCRIPT (VibeCheck + Ruang Rasa + Afterhours)
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. VIBESCHECK PERSONALITY QUIZ & RANDOM CHALLENGES
// --------------------------------------------------------------------------
const vcQuizzes = {
    personality: {
        tag: "01 / PERSONALITY QUIZ",
        title: "What's Your Social Vibe?",
        questions: [
            {
                q: "It's Friday evening with zero plans. What sounds best?",
                options: [
                    { text: "Cozy night in with a movie, snack, and blanket", type: "introvert" },
                    { text: "Coffee or dinner with one or two close friends", type: "ambivert" },
                    { text: "Going out where the energy and crowd are", type: "extrovert" }
                ]
            },
            {
                q: "At a gathering where you only know one person, you usually...",
                options: [
                    { text: "Stick close to them and observe the room", type: "introvert" },
                    { text: "Chat with a few new people, then take a breather", type: "ambivert" },
                    { text: "Work the room and make three new friends", type: "extrovert" }
                ]
            },
            {
                q: "How do you recharge after a busy week?",
                options: [
                    { text: "Pure solo time — phone on silent", type: "introvert" },
                    { text: "A mix of quiet morning + casual hangout later", type: "ambivert" },
                    { text: "Being around fun people and good conversation", type: "extrovert" }
                ]
            },
            {
                q: "In a group project, your natural role is...",
                options: [
                    { text: "Deep thinker who crafts thoughtful details", type: "introvert" },
                    { text: "Bridge builder who connects ideas and people", type: "ambivert" },
                    { text: "Energizer who kicks off brainstorming out loud", type: "extrovert" }
                ]
            }
        ],
        results: {
            introvert: {
                badge: "🌙",
                name: "Cozy Introvert",
                desc: "Thoughtful, observant, and deeply creative. You shine in meaningful 1-on-1 conversations and recharge best in peaceful spaces.",
                traits: ["Deep Listener", "Creative Mind", "Peaceful Energy"]
            },
            ambivert: {
                badge: "🦋",
                name: "Balanced Ambivert",
                desc: "Adaptable and intuitive. You love good company when the vibe is right, yet treasure your solo downtime just as much.",
                traits: ["Adaptable", "Great Connector", "Balanced Vibe"]
            },
            extrovert: {
                badge: "☀️",
                name: "Radiant Extrovert",
                desc: "Warm, expressive, and energized by connection. You bring life to any room and love turning moments into shared memories.",
                traits: ["Social Spark", "Bold Energy", "People Magnet"]
            }
        }
    }
};

const vcChallenges = [
    {
        icon: "📸",
        title: "Mini Photo Hunt",
        desc: "Take a photo of something pretty, weird, or colorful you'd normally walk right past today."
    },
    {
        icon: "💌",
        title: "Send an Unexpected Compliment",
        desc: "Text a friend or family member one genuine thing you appreciate about them — no occasion needed."
    },
    {
        icon: "🎶",
        title: "New Genre Roulette",
        desc: "Play a full song from a music genre or country you've never explored before."
    },
    {
        icon: "🌿",
        title: "10-Minute Screen Break",
        desc: "Step away from screens for 10 minutes: stretch, look outside, and sip a glass of water."
    },
    {
        icon: "✍️",
        title: "3-Line Time Capsule",
        desc: "Write three short sentences about where you are in life right now to read next month."
    },
    {
        icon: "🍵",
        title: "Treat Yourself Mindfully",
        desc: "Make or grab your favorite drink and enjoy it without multitasking or scrolling."
    }
];

const modal = document.getElementById("activity-modal");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");
let lastChallengeIndex = -1;

function openModal(html) {
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
}

function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
});

function startPersonalityQuiz(quizKey) {
    const quiz = vcQuizzes[quizKey];
    if (!quiz) return;

    let step = 0;
    const counts = {};

    function renderQuestion() {
        const item = quiz.questions[step];
        const optionsHtml = item.options
            .map((opt, idx) => `<button type="button" class="quiz-option" data-idx="${idx}">${opt.text}</button>`)
            .join("");

        openModal(`
            <span class="modal-tag">${quiz.tag}</span>
            <h2 class="modal-title" id="modal-title">${quiz.title}</h2>
            <p class="quiz-progress">Question ${step + 1} of ${quiz.questions.length}</p>
            <p class="modal-desc">${item.q}</p>
            <div class="quiz-options">${optionsHtml}</div>
        `);

        modalBody.querySelectorAll(".quiz-option").forEach((btn) => {
            btn.addEventListener("click", () => {
                const chosen = item.options[Number(btn.dataset.idx)];
                counts[chosen.type] = (counts[chosen.type] || 0) + 1;
                step += 1;
                if (step < quiz.questions.length) renderQuestion();
                else renderResult();
            });
        });
    }

    function renderResult() {
        const topType = Object.keys(counts).reduce((a, b) => (counts[a] >= counts[b] ? a : b));
        const res = quiz.results[topType];
        const traitsHtml = res.traits.map((t) => `<span>${t}</span>`).join("");

        openModal(`
            <span class="modal-tag">${quiz.tag} — RESULT</span>
            <div class="result-badge">${res.badge}</div>
            <h2 class="modal-title" id="modal-title">${res.name}</h2>
            <p class="modal-desc">${res.desc}</p>
            <div class="result-traits">${traitsHtml}</div>
            <div class="modal-actions">
                <button type="button" class="main-btn" id="retake-btn">Retake Quiz ↻</button>
                <button type="button" class="secondary-btn" id="done-btn">Done</button>
            </div>
        `);

        document.getElementById("retake-btn").addEventListener("click", () => startPersonalityQuiz(quizKey));
        document.getElementById("done-btn").addEventListener("click", closeModal);
    }

    renderQuestion();
}

function showRandomChallenge() {
    let idx;
    do {
        idx = Math.floor(Math.random() * vcChallenges.length);
    } while (idx === lastChallengeIndex && vcChallenges.length > 1);
    lastChallengeIndex = idx;

    const ch = vcChallenges[idx];

    openModal(`
        <span class="modal-tag">04 / RANDOM CHALLENGE</span>
        <div class="result-badge">${ch.icon}</div>
        <h2 class="modal-title" id="modal-title">${ch.title}</h2>
        <p class="modal-desc">${ch.desc}</p>
        <div class="modal-actions">
            <button type="button" class="main-btn" id="accept-challenge">I'll Do It! ✓</button>
            <button type="button" class="secondary-btn" id="next-challenge">Another One ↻</button>
        </div>
    `);

    document.getElementById("next-challenge").addEventListener("click", showRandomChallenge);
    document.getElementById("accept-challenge").addEventListener("click", (e) => {
        e.target.textContent = "Challenge Accepted! 🎉";
        e.target.disabled = true;
    });
}

document.querySelectorAll("[data-activity]").forEach((el) => {
    el.addEventListener("click", () => {
        const activity = el.dataset.activity;
        if (activity === "challenge") showRandomChallenge();
        else startPersonalityQuiz(activity);
    });
});


// --------------------------------------------------------------------------
// 2. RUANG RASA DAILY MOOD JOURNAL
// --------------------------------------------------------------------------
const JOURNAL_STORAGE_KEY = "vibescheck-ruangrasa-moods-v1";
const weekdays = ["Isn", "Sel", "Rab", "Kha", "Jum", "Sab", "Aha"];
const monthFormatter = new Intl.DateTimeFormat("ms-MY", { month: "long", year: "numeric" });
const dateFormatter = new Intl.DateTimeFormat("ms-MY", { weekday: "long", day: "numeric", month: "long" });

const journalMoods = [
    {
        id: "gembira",
        label: "Gembira",
        emoji: "😊",
        color: "#efb458",
        comment: "Ada sesuatu yang membawa keceriaan hari ini. Hargai detik kecil yang membuat anda tersenyum.",
        activity: "Kongsi kegembiraan dengan seseorang—hantar mesej yang baik, raikan satu perkara kecil, atau keluar menikmati udara segar.",
        quote: "“Somewhere, something incredible is waiting to be known.”",
        attribution: "— Carl Sagan, ahli astronomi (terjemahan: Sesuatu yang menakjubkan sedang menanti untuk ditemui.)"
    },
    {
        id: "tenang",
        label: "Tenang",
        emoji: "😌",
        color: "#82b8a0",
        comment: "Ketenangan memberi ruang untuk anda mendengar diri sendiri. Nikmati rentak yang terasa selesa.",
        activity: "Luangkan 10 minit untuk membaca, menyiram pokok, atau berjalan perlahan tanpa tergesa-gesa.",
        quote: "“Nothing in life is to be feared; it is only to be understood.”",
        attribution: "— Marie Curie, ahli fizik dan kimia (terjemahan: Hidup bukan untuk ditakuti, tetapi difahami.)"
    },
    {
        id: "biasa",
        label: "Biasa",
        emoji: "🙂",
        color: "#97a5c1",
        comment: "Hari yang biasa juga sebahagian daripada kehidupan. Anda tidak perlu rasa luar biasa setiap masa.",
        activity: "Pilih satu perkara mudah yang anda suka—buat minuman kegemaran, kemas satu ruang kecil, atau dengar lagu.",
        quote: "“The important thing is not to stop questioning.”",
        attribution: "— Albert Einstein, ahli fizik (terjemahan: Yang penting, jangan berhenti bertanya.)"
    },
    {
        id: "sedih",
        label: "Sedih",
        emoji: "😔",
        color: "#8299c8",
        comment: "Rasa sedih itu sebahagian daripada pengalaman manusia. Beri diri anda masa dan layanan yang lembut.",
        activity: "Cuba tulis apa yang bermain di fikiran, berehat seketika, atau hubungi seseorang yang anda percayai.",
        quote: "“Nothing in life is to be feared; it is only to be understood.”",
        attribution: "— Marie Curie, ahli fizik dan kimia (terjemahan: Hidup bukan untuk ditakuti, tetapi difahami.)"
    },
    {
        id: "tertekan",
        label: "Tertekan",
        emoji: "😣",
        color: "#d98679",
        comment: "Banyak perkara mungkin terasa berat sekarang. Anda boleh bergerak satu langkah kecil pada satu masa.",
        activity: "Berhenti sebentar, tarik nafas perlahan beberapa kali, kemudian pilih satu tugas kecil untuk diberi perhatian.",
        quote: "“Nothing in life is to be feared; it is only to be understood.”",
        attribution: "— Marie Curie, ahli fizik dan kimia (terjemahan: Hidup bukan untuk ditakuti, tetapi difahami.)"
    },
    {
        id: "bersemangat",
        label: "Bersemangat",
        emoji: "🤩",
        color: "#bc91c6",
        comment: "Tenaga dan rasa ingin tahu sedang bersama anda. Gunakan momentum ini dengan cara yang bermakna.",
        activity: "Mulakan projek yang anda nantikan, belajar sesuatu yang baharu, atau kongsi idea anda dengan rakan.",
        quote: "“Imagination is more important than knowledge.”",
        attribution: "— Albert Einstein, ahli fizik (terjemahan: Imaginasi lebih penting daripada pengetahuan.)"
    }
];

function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

const today = startOfDay(new Date());
let selectedDate = new Date(today);
let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let journalEntries = loadJournalEntries();

const calendarGrid = document.querySelector("#calendar-grid");
const monthTitle = document.querySelector("#month-title");
const moodOptionsEl = document.querySelector("#mood-options");
const summaryEl = document.querySelector("#monthly-summary");
const statusMessageEl = document.querySelector("#save-status");

function loadJournalEntries() {
    try {
        const stored = window.localStorage.getItem(JOURNAL_STORAGE_KEY);
        if (!stored) return {};
        const parsed = JSON.parse(stored);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
        return Object.fromEntries(
            Object.entries(parsed).filter(([, moodId]) => journalMoods.some((m) => m.id === moodId))
        );
    } catch (error) {
        return {};
    }
}

function saveJournalEntries() {
    try {
        window.localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(journalEntries));
        statusMessageEl.textContent = "Mood anda hanya disimpan pada peranti ini.";
        statusMessageEl.classList.remove("error");
    } catch (error) {
        statusMessageEl.textContent = "Mood tidak dapat disimpan pada peranti ini.";
        statusMessageEl.classList.add("error");
    }
}

function changeMonth(offset) {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + offset, 1);
    selectedDate = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
    renderJournal();
}

document.querySelector("#previous-month").addEventListener("click", () => changeMonth(-1));
document.querySelector("#next-month").addEventListener("click", () => changeMonth(1));
document.querySelector("#go-today").addEventListener("click", () => {
    selectedDate = new Date(today);
    visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    renderJournal();
});
document.querySelector("#clear-mood").addEventListener("click", () => {
    const key = dateKey(selectedDate);
    if (!journalEntries[key]) return;
    delete journalEntries[key];
    saveJournalEntries();
    renderJournal();
});

function renderJournal() {
    renderCalendar();
    renderMoodPicker();
    renderSummary();
    renderInspiration();
    const nextMonthBtn = document.querySelector("#next-month");
    const visibleIsCurrent = visibleMonth.getFullYear() === today.getFullYear() && visibleMonth.getMonth() === today.getMonth();
    nextMonthBtn.disabled = visibleMonth > today || visibleIsCurrent;
}

function renderCalendar() {
    monthTitle.textContent = monthFormatter.format(visibleMonth);
    calendarGrid.replaceChildren();

    weekdays.forEach((weekday) => {
        const heading = document.createElement("span");
        heading.className = "weekday";
        heading.textContent = weekday;
        calendarGrid.append(heading);
    });

    const firstDay = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
    const offset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();

    for (let blank = 0; blank < offset; blank += 1) {
        const spacer = document.createElement("span");
        spacer.className = "day-cell day-spacer";
        spacer.setAttribute("aria-hidden", "true");
        calendarGrid.append(spacer);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
        const date = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day);
        const key = dateKey(date);
        const mood = journalMoods.find((item) => item.id === journalEntries[key]);
        const isFuture = date > today;
        const button = document.createElement("button");
        button.className = "day-cell";
        button.type = "button";
        button.setAttribute("aria-label", `${dateFormatter.format(date)}${mood ? `, mood ${mood.label}` : ", belum direkodkan"}`);
        if (key === dateKey(selectedDate)) button.classList.add("selected");
        if (key === dateKey(today)) button.classList.add("today");
        button.disabled = isFuture;

        const dayNumber = document.createElement("span");
        dayNumber.className = "day-number";
        dayNumber.textContent = String(day);
        const emoji = document.createElement("span");
        emoji.className = "day-emoji";
        emoji.textContent = mood ? mood.emoji : "";
        button.append(dayNumber, emoji);
        button.addEventListener("click", () => {
            selectedDate = date;
            renderJournal();
        });
        calendarGrid.append(button);
    }
}

function renderMoodPicker() {
    const selectedKey = dateKey(selectedDate);
    const selectedMood = journalMoods.find((mood) => mood.id === journalEntries[selectedKey]);
    document.querySelector("#selected-date-title").textContent =
        selectedKey === dateKey(today) ? "Mood hari ini" : dateFormatter.format(selectedDate);
    moodOptionsEl.replaceChildren();

    journalMoods.forEach((mood) => {
        const button = document.createElement("button");
        button.className = "mood-btn";
        button.type = "button";
        button.disabled = selectedDate > today;
        if (selectedMood?.id === mood.id) button.classList.add("active");

        button.innerHTML = `${mood.emoji}<small>${mood.label}</small>`;
        button.addEventListener("click", () => {
            journalEntries[selectedKey] = mood.id;
            saveJournalEntries();
            renderJournal();
        });
        moodOptionsEl.append(button);
    });

    const clearButton = document.querySelector("#clear-mood");
    clearButton.hidden = !selectedMood || selectedDate > today;
    clearButton.textContent = selectedKey === dateKey(today) ? "Padam mood hari ini" : "Padam mood ini";
}

function renderSummary() {
    const monthKey = `${visibleMonth.getFullYear()}-${String(visibleMonth.getMonth() + 1).padStart(2, "0")}-`;
    const counts = new Map(journalMoods.map((mood) => [mood.id, 0]));
    Object.entries(journalEntries).forEach(([key, moodId]) => {
        if (key.startsWith(monthKey) && counts.has(moodId)) counts.set(moodId, counts.get(moodId) + 1);
    });

    const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
    if (total === 0) {
        summaryEl.innerHTML = `<div class="empty-summary"><span class="empty-emoji">🌱</span><strong>Ruang ini masih kosong</strong><p>Catat mood harian untuk melihat corak perasaan anda sepanjang bulan.</p></div>`;
        return;
    }

    const highestCount = Math.max(...counts.values());
    const leaders = journalMoods.filter((mood) => counts.get(mood.id) === highestCount);
    const top = leaders[0];
    const topLabel = leaders.map((mood) => mood.label).join(" & ");

    const entriesMarkup = journalMoods
        .filter((mood) => counts.get(mood.id) > 0)
        .sort((a, b) => counts.get(b.id) - counts.get(a.id) || journalMoods.indexOf(a) - journalMoods.indexOf(b))
        .map((mood) => {
            const count = counts.get(mood.id);
            const percentage = Math.round((count / total) * 100);
            return `<div class="breakdown-item">
                <div class="breakdown-top"><span>${mood.emoji}</span><strong>${mood.label}</strong><span class="breakdown-count">${count} hari · ${percentage}%</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${percentage}%;background:${mood.color}"></div></div>
                <p class="breakdown-comment">${mood.comment}</p>
            </div>`;
        }).join("");

    summaryEl.innerHTML = `
        <p class="monthly-total"><strong>${total} catatan</strong> bulan ini</p>
        <div class="top-mood">
            <span class="top-mood-emoji">${top.emoji}</span>
            <div><span class="top-mood-label">Paling kerap dirasa</span><div class="top-mood-name">${topLabel}</div></div>
            <span class="top-mood-count">${highestCount}d</span>
        </div>
        <div class="mood-breakdown">${entriesMarkup}</div>`;
}

function renderInspiration() {
    const selectedMood = journalMoods.find((mood) => mood.id === journalEntries[dateKey(selectedDate)]);
    const monthKey = `${visibleMonth.getFullYear()}-${String(visibleMonth.getMonth() + 1).padStart(2, "0")}-`;
    const counts = journalMoods.map((mood) => ({
        mood,
        count: Object.entries(journalEntries).filter(([key, value]) => key.startsWith(monthKey) && value === mood.id).length
    }));
    const top = counts.reduce((best, item) => (item.count > best.count ? item : best), { mood: null, count: 0 });
    const mood = selectedMood || (top.count ? top.mood : null);

    document.querySelector("#quote-text").textContent = mood ? mood.quote : "Perasaan anda layak diberi ruang, satu hari pada satu masa.";
    document.querySelector("#quote-attribution").textContent = mood ? mood.attribution : "— Nota untuk diri sendiri";
    document.querySelector("#activity-copy").textContent = mood
        ? mood.activity
        : "Pilih mood anda untuk menerima cadangan aktiviti kecil yang sesuai.";
}


// --------------------------------------------------------------------------
// 3. AFTERHOURS MUSIC LOUNGE & QUIZ
// --------------------------------------------------------------------------
const SONGS = [
    {
        id: "die-with-a-smile",
        title: "Die With A Smile",
        artist: "Lady Gaga & Bruno Mars",
        language: "English",
        genre: "Ballad",
        year: 2024,
        spotifyId: "2plbrEY59IikOBgBGLjaoe",
        cover: "https://placehold.co/400x400/8060AA/FFFCF8?text=Die+With+A+Smile",
        popular: true,
        recommended: true,
        recent: true,
        playlists: ["late-night", "rainy-days", "love-notes", "healing"]
    },
    {
        id: "birds-of-a-feather",
        title: "BIRDS OF A FEATHER",
        artist: "Billie Eilish",
        language: "English",
        genre: "Pop",
        year: 2024,
        spotifyId: "6dOtVTDdiauQNBQEDOtlAB",
        cover: "https://placehold.co/400x400/9973C5/FFFCF8?text=Birds+Of+A+Feather",
        popular: true,
        recommended: true,
        recent: false,
        playlists: ["love-notes", "feel-good", "soft-morning"]
    },
    {
        id: "apt-rose-bruno",
        title: "APT.",
        artist: "ROSÉ & Bruno Mars",
        language: "Korean",
        genre: "Pop",
        year: 2024,
        spotifyId: "5vNRhkKd0yEAg8suGBpjeY",
        cover: "https://placehold.co/400x400/E6D8F7/392A4D?text=APT.",
        popular: true,
        recommended: true,
        recent: true,
        playlists: ["feel-good"]
    },
    {
        id: "who-jimin",
        title: "Who",
        artist: "Jimin",
        language: "Korean",
        genre: "R&B",
        year: 2024,
        spotifyId: "7tI8dRuH2Yc6RuoTjxo4dU",
        cover: "https://placehold.co/400x400/523772/FFFCF8?text=Who",
        popular: true,
        recommended: true,
        recent: true,
        playlists: ["late-night", "love-notes"]
    },
    {
        id: "mantra-jennie",
        title: "Mantra",
        artist: "JENNIE",
        language: "Korean",
        genre: "Pop",
        year: 2024,
        spotifyId: "1kUyOJb3fzUo8r0OCz5SQk",
        cover: "https://placehold.co/400x400/F9DDE9/392A4D?text=Mantra",
        popular: true,
        recommended: false,
        recent: true,
        playlists: ["feel-good", "soft-morning"]
    },
    {
        id: "golden-hour-jvke",
        title: "golden hour",
        artist: "JVKE",
        language: "English",
        genre: "Pop",
        year: 2022,
        spotifyId: "6GD1eomgaGT1Epto6Q5eAo",
        cover: "https://placehold.co/400x400/F9E8C8/392A4D?text=golden+hour",
        popular: true,
        recommended: false,
        recent: false,
        playlists: ["soft-morning", "love-notes", "feel-good"]
    },
    {
        id: "golden-huntrx",
        title: "Golden",
        artist: "HUNTR/X, EJae, AUDREY NUNA, REI AMI",
        language: "Korean",
        genre: "Pop",
        year: 2025,
        spotifyId: "1CPZ5BxNNd0n0nF4Orb9JS",
        cover: "https://placehold.co/400x400/D7EAF5/392A4D?text=Golden",
        popular: true,
        recommended: true,
        recent: true,
        playlists: ["feel-good", "soft-morning"]
    },
    {
        id: "soda-pop-saja-boys",
        title: "Soda Pop",
        artist: "Saja Boys",
        language: "Korean",
        genre: "Pop",
        year: 2025,
        spotifyId: "02sy7FAs8dkDNYsHp4Ul3f",
        cover: "https://placehold.co/400x400/E9DDF8/392A4D?text=Soda+Pop",
        popular: false,
        recommended: false,
        recent: true,
        playlists: ["feel-good"]
    },
    {
        id: "takedown-huntrx",
        title: "Takedown",
        artist: "HUNTR/X, EJae, AUDREY NUNA, REI AMI",
        language: "Korean",
        genre: "Pop",
        year: 2025,
        spotifyId: "0MHStU0muAIEMbwdnebYu2",
        cover: "https://placehold.co/400x400/392A4D/FFFCF8?text=Takedown",
        popular: false,
        recommended: false,
        recent: true,
        playlists: ["feel-good"]
    },
    {
        id: "penghuni-mimpi-ria",
        title: "penghuni_mimpi.wav",
        artist: "Ria",
        language: "Malay",
        genre: "R&B",
        year: 2026,
        spotifyId: "6RuCPj6KTuXqt4Hgvw3iVY",
        cover: "https://placehold.co/400x400/76529F/FFFCF8?text=penghuni_mimpi",
        popular: false,
        recommended: true,
        recent: true,
        playlists: ["late-night", "rainy-days", "healing"]
    },
    {
        id: "lagu-tiga-dukes",
        title: "Lagu Tiga",
        artist: "Dukes",
        language: "Malay",
        genre: "Alternative",
        year: 2025,
        spotifyId: "6ViVTewgOgggJVvbcj6piB",
        cover: "https://placehold.co/400x400/8865B9/FFFCF8?text=Lagu+Tiga",
        popular: true,
        recommended: true,
        recent: true,
        playlists: ["late-night", "healing"]
    },
    {
        id: "love-comes-back-baekhyun",
        title: "Love Comes Back",
        artist: "BAEKHYUN",
        language: "Korean",
        genre: "R&B",
        year: 2025,
        spotifyId: "4oJ85erciUCH6Z8ADVOCsR",
        cover: "https://placehold.co/400x400/A17BC9/FFFCF8?text=Love+Comes+Back",
        popular: true,
        recommended: true,
        recent: true,
        playlists: ["love-notes", "rainy-days", "soft-morning"]
    },
    {
        id: "jinikka-kard",
        title: "JINIKKA",
        artist: "KARD",
        language: "Korean",
        genre: "R&B",
        year: 2017,
        spotifyId: "0Zx3KZct1ctTsBCsgL2LrH",
        cover: "https://placehold.co/400x400/65576F/FFFCF8?text=JINIKKA",
        popular: false,
        recommended: false,
        recent: false,
        playlists: ["late-night", "love-notes"]
    }
];

const PLAYLISTS = [
    {
        id: "late-night",
        name: "Late Night",
        description: "For quiet nights, deep thoughts, late-night drives and peaceful listening.",
        cover: "https://placehold.co/600x400/392A4D/FFFCF8?text=Late+Night"
    },
    {
        id: "soft-morning",
        name: "Soft Morning",
        description: "For gentle mornings, relaxing moments and positive beginnings.",
        cover: "https://placehold.co/600x400/E6D8F7/392A4D?text=Soft+Morning"
    },
    {
        id: "rainy-days",
        name: "Rainy Days",
        description: "For rainy weather, nostalgic feelings and emotional songs.",
        cover: "https://placehold.co/600x400/D7EAF5/392A4D?text=Rainy+Days"
    },
    {
        id: "love-notes",
        name: "Love Notes",
        description: "For romantic feelings, love songs and sweet moments.",
        cover: "https://placehold.co/600x400/F9DDE9/392A4D?text=Love+Notes"
    },
    {
        id: "healing",
        name: "Healing",
        description: "For heartbreak, self-reflection, emotional recovery and comfort.",
        cover: "https://placehold.co/600x400/8060AA/FFFCF8?text=Healing"
    },
    {
        id: "feel-good",
        name: "Feel Good",
        description: "For happy moods, positive energy and songs that make people feel good.",
        cover: "https://placehold.co/600x400/F9E8C8/392A4D?text=Feel+Good"
    }
];

const AH_QUIZ_QUESTIONS = [
    {
        id: 1,
        question: "What kind of lighting matches how you usually listen to music?",
        options: [
            { label: "Warm lamp light or slow morning sunlight", vibe: "chill" },
            { label: "Golden hour glow with big main-character energy", vibe: "mainCharacter" },
            { label: "Bright, lively room ready to move and sing along", vibe: "party" },
            { label: "Dim room or window rain while reflecting", vibe: "sad" }
        ]
    },
    {
        id: 2,
        question: "Pick your ideal afterhours moment:",
        options: [
            { label: "Sipping tea or journaling in peace", vibe: "chill" },
            { label: "Walking down the street feeling unstoppable", vibe: "mainCharacter" },
            { label: "Hanging out with friends with high energy", vibe: "party" },
            { label: "Sitting with memories and tender feelings", vibe: "sad" }
        ]
    },
    {
        id: 3,
        question: "Which lyric or mood pulls you in the most?",
        options: [
            { label: "Gentle reassurance and calm warmth", vibe: "chill" },
            { label: "Confidence, romance, and bright momentum", vibe: "mainCharacter" },
            { label: "Playful hooks that lift the mood instantly", vibe: "party" },
            { label: "Deep emotion, longing, and honest heartache", vibe: "sad" }
        ]
    },
    {
        id: 4,
        question: "How do you choose what to play next?",
        options: [
            { label: "Whatever keeps the room calm and unhurried", vibe: "chill" },
            { label: "Something that makes the moment feel cinematic", vibe: "mainCharacter" },
            { label: "Something upbeat that gets everyone smiling", vibe: "party" },
            { label: "Something that understands what I am feeling", vibe: "sad" }
        ]
    },
    {
        id: 5,
        question: "What does music do best for you after a long day?",
        options: [
            { label: "Helps me unwind and breathe easily", vibe: "chill" },
            { label: "Reminds me of my spark and dreaminess", vibe: "mainCharacter" },
            { label: "Recharges my energy for a fun night", vibe: "party" },
            { label: "Gives space for emotion and quiet healing", vibe: "sad" }
        ]
    }
];

const AH_QUIZ_VIBES = {
    chill: {
        title: "Chill Soul 🌿",
        tagline: "Calm, relaxed and peaceful music.",
        description: "You gravitate toward warm, unhurried melodies that bring ease to quiet mornings, soft evenings, and reflective pauses.",
        recommendedPlaylists: ["soft-morning", "late-night"],
        recommendedSongIds: ["golden-hour-jvke", "penghuni-mimpi-ria", "who-jimin"]
    },
    mainCharacter: {
        title: "Main Character Energy ✨",
        tagline: "Confident, dreamy and uplifting music.",
        description: "You love songs that make everyday moments feel cinematic, romantic, and full of poise—whether it is golden hour or a fresh start.",
        recommendedPlaylists: ["love-notes", "soft-morning"],
        recommendedSongIds: ["birds-of-a-feather", "mantra-jennie", "golden-hour-jvke"]
    },
    party: {
        title: "Party Lover ⚡",
        tagline: "Energetic, fun and upbeat music.",
        description: "You bring lively energy and joy to every room, drawn to catchy hooks, bright rhythms, and tracks that lift spirits right away.",
        recommendedPlaylists: ["feel-good"],
        recommendedSongIds: ["apt-rose-bruno", "golden-huntrx", "soda-pop-saja-boys"]
    },
    sad: {
        title: "Sad Song Enthusiast 🌧️",
        tagline: "Emotional, nostalgic and meaningful music.",
        description: "You connect deeply with expressive vocals, rainy-day atmosphere, and songs that hold space for longing, memory, and healing.",
        recommendedPlaylists: ["rainy-days", "healing", "late-night"],
        recommendedSongIds: ["die-with-a-smile", "penghuni-mimpi-ria", "who-jimin"]
    }
};

const FAVOURITES_STORAGE_KEY = "vibescheck_favourites_v1";
const musicState = {
    activeTab: "library",
    selectedPlaylistId: null,
    favourites: loadFavourites(),
    search: "",
    language: "All",
    genre: "All",
    quizAnswers: {},
    quizCompleted: false
};

function loadFavourites() {
    try {
        const raw = localStorage.getItem(FAVOURITES_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveFavourites() {
    try {
        localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(musicState.favourites));
    } catch (e) {
        showToast("Unable to save favourites in browser storage.");
    }
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById("status-toast");
    const toastText = document.getElementById("status-toast-text");
    toastText.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function toggleFavourite(songId) {
    const song = SONGS.find((s) => s.id === songId);
    if (!song) return;

    const idx = musicState.favourites.indexOf(songId);
    if (idx === -1) {
        musicState.favourites.push(songId);
        showToast(`Added "${song.title}" to Favourites ♡`);
    } else {
        musicState.favourites.splice(idx, 1);
        showToast(`Removed "${song.title}" from Favourites.`);
    }
    saveFavourites();
    updateFavBadge();
    renderMusicAll();
}

function updateFavBadge() {
    document.getElementById("fav-count").textContent = String(musicState.favourites.length);
}

function renderSongCard(song) {
    const isFav = musicState.favourites.includes(song.id);
    const spotifyUrl = `https://open.spotify.com/track/${encodeURIComponent(song.spotifyId)}`;
    const fallbackCover = `https://placehold.co/400x400/E9DDF8/392A4D?text=${encodeURIComponent(song.title)}`;

    return `
        <article class="song-card">
            <div>
                <div class="song-cover-wrap">
                    <img src="${escapeHtml(song.cover)}" onerror="this.onerror=null;this.src='${fallbackCover}';" alt="${escapeHtml(song.title)}" loading="lazy" />
                    <button type="button" class="fav-heart-btn ${isFav ? "active" : ""}" onclick="toggleFavourite('${escapeHtml(song.id)}')" aria-label="Toggle favourite">
                        ${isFav ? "♥" : "♡"}
                    </button>
                </div>
                <div style="margin-top: 14px;">
                    <div class="song-badges">
                        <span class="badge-pill">${escapeHtml(song.language)}</span>
                        <span class="badge-pill alt">${escapeHtml(song.genre)}</span>
                        ${song.year ? `<span class="badge-pill">${escapeHtml(song.year)}</span>` : ""}
                    </div>
                    <h3 class="song-title">${escapeHtml(song.title)}</h3>
                    <p class="song-artist">${escapeHtml(song.artist)}</p>
                </div>
            </div>
            <a href="${spotifyUrl}" target="_blank" rel="noopener noreferrer" class="spotify-btn">
                Listen on Spotify ↗
            </a>
        </article>
    `;
}

// Music Tabs Switching
function switchMusicTab(tabName) {
    musicState.activeTab = tabName;
    document.querySelectorAll(".music-tab").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.musicTab === tabName);
    });
    document.querySelectorAll(".music-panel").forEach((panel) => {
        panel.hidden = panel.id !== `music-panel-${tabName}`;
    });
    renderMusicAll();
}

document.querySelectorAll(".music-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchMusicTab(btn.dataset.musicTab));
});

// Filters & Discover
const LANGUAGE_OPTIONS = [
    { id: "All", label: "All Songs" },
    { id: "Malay", label: "Malay" },
    { id: "English", label: "English" },
    { id: "Korean", label: "Korean" },
    { id: "Popular", label: "Popular" },
    { id: "Recent", label: "Recently Added" }
];
const GENRE_OPTIONS = ["All", "Pop", "R&B", "Alternative", "Ballad"];

function renderDiscoverFilters() {
    document.getElementById("language-filter-group").innerHTML = LANGUAGE_OPTIONS.map((opt) => `
        <button type="button" class="filter-pill ${musicState.language === opt.id ? "active" : ""}" onclick="setMusicLang('${opt.id}')">${opt.label}</button>
    `).join("");

    document.getElementById("genre-filter-group").innerHTML = GENRE_OPTIONS.map((g) => `
        <button type="button" class="filter-pill ${musicState.genre === g ? "active" : ""}" onclick="setMusicGenre('${g}')">${g === "All" ? "All Genres" : g}</button>
    `).join("");
}

function setMusicLang(lang) {
    musicState.language = lang;
    renderDiscoverSongs();
}

function setMusicGenre(genre) {
    musicState.genre = genre;
    renderDiscoverSongs();
}

const searchInput = document.getElementById("discover-search");
const clearSearchBtn = document.getElementById("clear-search-btn");

searchInput.addEventListener("input", () => {
    musicState.search = searchInput.value.trim().toLowerCase();
    renderDiscoverSongs();
});

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    musicState.search = "";
    renderDiscoverSongs();
});

function resetMusicFilters() {
    searchInput.value = "";
    musicState.search = "";
    musicState.language = "All";
    musicState.genre = "All";
    renderDiscoverSongs();
}

document.getElementById("reset-filters-btn").addEventListener("click", resetMusicFilters);
document.getElementById("empty-reset-btn").addEventListener("click", resetMusicFilters);

function renderDiscoverSongs() {
    renderDiscoverFilters();
    clearSearchBtn.hidden = musicState.search.length === 0;

    const filtered = SONGS.filter((song) => {
        if (musicState.language === "Malay" && song.language !== "Malay") return false;
        if (musicState.language === "English" && song.language !== "English") return false;
        if (musicState.language === "Korean" && song.language !== "Korean") return false;
        if (musicState.language === "Popular" && !song.popular) return false;
        if (musicState.language === "Recent" && !song.recent) return false;
        if (musicState.genre !== "All" && song.genre !== musicState.genre) return false;

        if (musicState.search.length > 0) {
            const hay = `${song.title} ${song.artist} ${song.language} ${song.genre} ${song.year || ""}`.toLowerCase();
            if (!hay.includes(musicState.search)) return false;
        }
        return true;
    });

    document.getElementById("discover-results-count").textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "song" : "songs"}`;

    const gridEl = document.getElementById("discover-songs-grid");
    const emptyEl = document.getElementById("discover-empty-state");

    if (filtered.length === 0) {
        gridEl.innerHTML = "";
        emptyEl.hidden = false;
    } else {
        emptyEl.hidden = true;
        gridEl.innerHTML = filtered.map(renderSongCard).join("");
    }
}

// Playlists
function openPlaylist(playlistId) {
    musicState.selectedPlaylistId = playlistId;
    switchMusicTab("playlists");
}

document.getElementById("back-playlists-btn").addEventListener("click", () => {
    musicState.selectedPlaylistId = null;
    renderPlaylistsView();
});

function renderPlaylistsView() {
    const overviewEl = document.getElementById("playlists-overview");
    const detailEl = document.getElementById("playlist-detail");

    document.getElementById("playlists-grid").innerHTML = PLAYLISTS.map((pl) => {
        const count = SONGS.filter((s) => s.playlists.includes(pl.id)).length;
        return `
            <article class="playlist-card" onclick="openPlaylist('${pl.id}')">
                <div class="playlist-cover">
                    <img src="${pl.cover}" alt="${escapeHtml(pl.name)}" loading="lazy" />
                </div>
                <div class="playlist-info">
                    <div class="playlist-top">
                        <h3>${escapeHtml(pl.name)}</h3>
                        <span class="badge-pill">${count} songs</span>
                    </div>
                    <p>${escapeHtml(pl.description)}</p>
                    <span class="playlist-open-label">Open Playlist →</span>
                </div>
            </article>
        `;
    }).join("");

    if (!musicState.selectedPlaylistId) {
        overviewEl.hidden = false;
        detailEl.hidden = true;
        return;
    }

    const pl = PLAYLISTS.find((p) => p.id === musicState.selectedPlaylistId);
    if (!pl) return;

    overviewEl.hidden = true;
    detailEl.hidden = false;

    const songs = SONGS.filter((s) => s.playlists.includes(pl.id));
    document.getElementById("playlist-detail-header").innerHTML = `
        <img src="${pl.cover}" alt="${escapeHtml(pl.name)}" />
        <div>
            <span class="mini-tag">MOOD PLAYLIST · ${songs.length} SONGS</span>
            <h3 style="font-size: 28px; font-weight: 900; margin: 6px 0;">${escapeHtml(pl.name)}</h3>
            <p style="color: #65576F; font-size: 14px;">${escapeHtml(pl.description)}</p>
        </div>
    `;
    document.getElementById("playlist-detail-songs").innerHTML = songs.map(renderSongCard).join("");
}

// Favourites
document.getElementById("clear-favourites-btn").addEventListener("click", () => {
    musicState.favourites = [];
    saveFavourites();
    updateFavBadge();
    renderFavouritesView();
    showToast("Cleared all favourite songs.");
});

document.getElementById("fav-discover-btn").addEventListener("click", () => switchMusicTab("library"));

function renderFavouritesView() {
    const favSongs = SONGS.filter((s) => musicState.favourites.includes(s.id));
    const gridEl = document.getElementById("favourites-songs-grid");
    const emptyEl = document.getElementById("favourites-empty-state");
    const clearBtn = document.getElementById("clear-favourites-btn");

    if (favSongs.length === 0) {
        gridEl.innerHTML = "";
        emptyEl.hidden = false;
        clearBtn.hidden = true;
    } else {
        emptyEl.hidden = true;
        clearBtn.hidden = false;
        gridEl.innerHTML = favSongs.map(renderSongCard).join("");
    }
}

// Music Vibe Quiz
function selectAhQuizAnswer(qId, vibe) {
    musicState.quizAnswers[qId] = vibe;
    renderAhQuiz();
}

function submitAhQuiz() {
    const count = Object.keys(musicState.quizAnswers).length;
    if (count < AH_QUIZ_QUESTIONS.length) {
        showToast(`Please answer all ${AH_QUIZ_QUESTIONS.length} questions (${count}/${AH_QUIZ_QUESTIONS.length} answered).`);
        return;
    }
    musicState.quizCompleted = true;
    renderAhQuiz();
}

function retakeAhQuiz() {
    musicState.quizAnswers = {};
    musicState.quizCompleted = false;
    renderAhQuiz();
}

function renderAhQuiz() {
    const container = document.getElementById("ah-quiz-container");

    if (musicState.quizCompleted) {
        const scores = { chill: 0, mainCharacter: 0, party: 0, sad: 0 };
        Object.values(musicState.quizAnswers).forEach((v) => {
            if (scores[v] !== undefined) scores[v] += 1;
        });
        const bestKey = Object.keys(scores).reduce((a, b) => (scores[a] >= scores[b] ? a : b));
        const res = AH_QUIZ_VIBES[bestKey];
        const recSongs = SONGS.filter((s) => res.recommendedSongIds.includes(s.id));

        container.innerHTML = `
            <div style="background: #F5EDF9; padding: 24px; border-radius: 22px; margin-bottom: 24px;">
                <span class="mini-tag">YOUR MUSIC VIBE RESULT</span>
                <h4 style="font-size: 28px; font-weight: 900; margin: 6px 0;">${res.title}</h4>
                <p style="font-weight: 800; color: #76529F; margin-bottom: 8px;">${res.tagline}</p>
                <p style="font-size: 14px; color: #65576F; margin-bottom: 16px;">${res.description}</p>
                <button type="button" class="secondary-btn" onclick="retakeAhQuiz()">Retake Music Quiz ↻</button>
            </div>
            <h4 style="font-size: 18px; font-weight: 900; margin-bottom: 16px;">Recommended Tracks For Your Vibe</h4>
            <div class="songs-grid">${recSongs.map(renderSongCard).join("")}</div>
        `;
        return;
    }

    const answered = Object.keys(musicState.quizAnswers).length;
    container.innerHTML = `
        ${AH_QUIZ_QUESTIONS.map((q, idx) => `
            <div class="ah-question-card">
                <span class="mini-tag">QUESTION ${idx + 1} OF ${AH_QUIZ_QUESTIONS.length}</span>
                <h4>${escapeHtml(q.question)}</h4>
                <div class="ah-options-grid">
                    ${q.options.map((opt) => `
                        <button type="button" class="ah-opt-btn ${musicState.quizAnswers[q.id] === opt.vibe ? "selected" : ""}" onclick="selectAhQuizAnswer(${q.id}, '${opt.vibe}')">
                            ${escapeHtml(opt.label)}
                        </button>
                    `).join("")}
                </div>
            </div>
        `).join("")}
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-top: 16px;">
            <span style="font-size: 13px; font-weight: 700; color: #71647C;">Answered ${answered} of ${AH_QUIZ_QUESTIONS.length} questions</span>
            <button type="button" class="main-btn" onclick="submitAhQuiz()">Reveal My Music Vibe ✨</button>
        </div>
    `;
}

function renderMusicAll() {
    renderDiscoverSongs();
    renderPlaylistsView();
    renderFavouritesView();
    renderAhQuiz();
}

// Initialize Everything
renderJournal();
updateFavBadge();
renderMusicAll();
