/* =========================================
   ALI × TOTA
   CONTENT & SURPRISES SYSTEM
========================================= */

/* =========================================
   01 - OUR STORY
========================================= */

const storyData = [
  {
    date: "12 NOVEMBER 2026",
    title: "البداية",
    description:
      "في اليوم ده بدأت حكاية مختلفة، يمكن وقتها مكانش واضح قد إيه الأيام الجاية هتكون مميزة.",
  },

  {
    date: "THE FIRST DAYS",
    title: "أول التفاصيل",
    description:
      "بدأنا نعرف تفاصيل بعض أكتر، وكل يوم كان بيضيف ذكرى جديدة للحكاية.",
  },

  {
    date: "MORE MEMORIES",
    title: "ذكريات صغيرة",
    description:
      "أوقات بسيطة وكلام عادي، لكنه بقى جزء من ذكريات ليها مكان خاص.",
  },

  {
    date: "01 JANUARY 2027",
    title: "بداية سنة جديدة",
    description: "سنة جديدة بنستقبلها بذكريات جميلة، وأمنيات كتير لأيام أحلى.",
  },
];

/* =========================================
   02 - LOVE LETTERS
========================================= */

const lettersData = [
  {
    title: "رسالة ليكي",
    icon: "fa-envelope",
    message:
      "يمكن الكلام مهما كان طويل مش هيقدر يوصف قيمة وجودك، بس حابب تعرفي إن وجودك في أيامي حاجة بقدرها جدًا.",
  },

  {
    title: "تفاصيلك",
    icon: "fa-heart",
    message:
      "في تفاصيل صغيرة ممكن تعدي على أي حد عادي، لكن بالنسبة ليا بتفضل في الذاكرة وبتعمل فرق كبير.",
  },

  {
    title: "وقت الزعل",
    icon: "fa-cloud",
    message:
      "أتمنى إننا نعرف نتكلم ونفهم بعض حتى في أصعب الأوقات، وإن الاختلاف عمره ما يقلل الاحترام بينا.",
  },

  {
    title: "لما تفتحي الموقع",
    icon: "fa-star",
    message:
      "افتكري إن الموقع ده اتعمل بعناية عشان يكون ذكرى لطيفة من بداية سنة جديدة.",
  },
];

/* =========================================
   03 - OUR UNIVERSE
========================================= */

const universeData = [
  {
    question: "إيه أول تاريخ في حكايتنا؟",
    answer: "12 نوفمبر 2026 ❤️",
    icon: "fa-calendar-heart",
  },

  {
    question: "إيه اسم موقعنا؟",
    answer: "ALI × TOTA",
    icon: "fa-globe",
  },

  {
    question: "الموقع معمول بمناسبة إيه؟",
    answer: "بداية سنة جديدة 01.01.2027",
    icon: "fa-gift",
  },

  {
    question: "إيه أهم حاجة في أي علاقة؟",
    answer: "الاحترام والثقة والتفاهم.",
    icon: "fa-handshake",
  },
];

/* =========================================
   04 - OUR PROMISES
========================================= */

const promisesData = [
  "أوعدك إن الاحترام يفضل أساس التعامل بينا.",

  "أوعدك إن الكلام والتفاهم يكونوا دايمًا أول حل.",

  "أوعدك إني أقدّر التفاصيل الصغيرة قبل الكبيرة.",

  "أوعدك إن كل اختلاف بينا يكون فرصة نفهم بعض أكتر.",

  "أوعدك إن الصراحة تفضل موجودة مهما كان الموضوع.",

  "أوعدك إن كل ذكرى حلوة نعيشها تستحق التقدير.",

  "أوعدك إننا نشجع بعض على أحلامنا ونجاحنا.",

  "أوعدك إن بداية كل يوم تكون فرصة جديدة للأحسن.",
];

/* =========================================
   05 - SURPRISES DATA
========================================= */

const surprisesData = [
  {
    icon: "fa-star",
    title: "رسالة صغيرة",
    message:
      "أتمنى السنة الجديدة تكون مليانة نجاح وراحة بال وضحك وذكريات جميلة.",
  },

  {
    icon: "fa-moon",
    title: "أمنية",
    message: "أتمنى كل حاجة حلوة نفسك تحققيها تلاقي طريقها ليكي.",
  },

  {
    icon: "fa-gift",
    title: "هدية من القلب",
    message:
      "الهدية دي مش حاجة مادية، دي ذكرى رقمية معمولة مخصوص عشان تفضل موجودة.",
  },

  {
    icon: "fa-sparkles",
    title: "بداية جديدة",
    message: "صفحة جديدة وسنة جديدة وفرص كتير لحاجات أجمل.",
  },
];

/* =========================================
   06 - ELEMENTS
========================================= */

const storyTimeline = document.getElementById("storyTimeline");

const lettersContainer = document.getElementById("lettersContainer");

const universeContainer = document.getElementById("universeContainer");

const promisesContainer = document.getElementById("promisesContainer");

const surprisesContainer = document.getElementById("surprisesContainer");

/* =========================================
   07 - RENDER STORY
========================================= */

function renderStory() {
  if (!storyTimeline) return;

  storyTimeline.innerHTML = "";

  storyData.forEach((item, index) => {
    const storyItem = document.createElement("article");

    storyItem.className = "story-item reveal";

    storyItem.innerHTML = `

            <div class="story-card">

                <span class="story-date">
                    ${item.date}
                </span>

                <h3>
                    ${item.title}
                </h3>

                <p>
                    ${item.description}
                </p>

            </div>

        `;

    storyTimeline.appendChild(storyItem);
  });
}

/* =========================================
   08 - RENDER LETTERS
========================================= */

function renderLetters() {
  if (!lettersContainer) return;

  lettersContainer.innerHTML = "";

  lettersData.forEach((letter) => {
    const card = document.createElement("article");

    card.className = "letter-card reveal";

    card.innerHTML = `

            <div class="letter-icon">

                <i class="fa-solid ${letter.icon}"></i>

            </div>

            <h3>
                ${letter.title}
            </h3>

            <p>
                ${letter.message}
            </p>

        `;

    lettersContainer.appendChild(card);
  });
}

/* =========================================
   09 - RENDER UNIVERSE
========================================= */

function renderUniverse() {
  if (!universeContainer) return;

  universeContainer.innerHTML = "";

  universeData.forEach((item, index) => {
    const card = document.createElement("article");

    card.className = "universe-card reveal";

    card.innerHTML = `

            <div class="universe-icon">

                <i class="fa-solid ${item.icon}"></i>

            </div>

            <h3>
                ${item.question}
            </h3>

            <button
                type="button"
                class="universe-answer-btn"
                aria-expanded="false"
            >

                اكتشفي الإجابة

            </button>

            <p class="universe-answer" hidden>

                ${item.answer}

            </p>

        `;

    const button = card.querySelector(".universe-answer-btn");

    const answer = card.querySelector(".universe-answer");

    button.addEventListener("click", () => {
      const isHidden = answer.hidden;

      answer.hidden = !isHidden;

      button.textContent = isHidden ? "إخفاء الإجابة" : "اكتشفي الإجابة";

      button.setAttribute("aria-expanded", String(isHidden));
    });

    universeContainer.appendChild(card);
  });
}

/* =========================================
   10 - RENDER PROMISES
========================================= */

function renderPromises() {
  if (!promisesContainer) return;

  promisesContainer.innerHTML = "";

  promisesData.forEach((promise, index) => {
    const item = document.createElement("div");

    item.className = "promise-item reveal";

    item.innerHTML = `

            <span class="promise-number">

                ${String(index + 1).padStart(2, "0")}

            </span>

            <p>
                ${promise}
            </p>

        `;

    promisesContainer.appendChild(item);
  });
}

/* =========================================
   11 - RENDER SURPRISES
========================================= */

function renderSurprises() {
  if (!surprisesContainer) return;

  surprisesContainer.innerHTML = "";

  surprisesData.forEach((surprise) => {
    const card = document.createElement("article");

    card.className = "surprise-card reveal";

    card.innerHTML = `

            <div class="surprise-icon">

                <i class="fa-solid ${surprise.icon}"></i>

            </div>

            <h3>
                ${surprise.title}
            </h3>

            <button
                type="button"
                class="surprise-open-btn"
            >

                افتحي المفاجأة

            </button>

            <p class="surprise-message" hidden>

                ${surprise.message}

            </p>

        `;

    const button = card.querySelector(".surprise-open-btn");

    const message = card.querySelector(".surprise-message");

    button.addEventListener("click", () => {
      const isHidden = message.hidden;

      message.hidden = !isHidden;

      button.textContent = isHidden ? "إغلاق المفاجأة" : "افتحي المفاجأة";
    });

    surprisesContainer.appendChild(card);
  });
}

/* =========================================
   12 - INITIALIZE CONTENT
========================================= */

function initializeSurprises() {
  renderStory();

  renderLetters();

  renderUniverse();

  renderPromises();

  renderSurprises();
}

/* =========================================
   13 - START
========================================= */

initializeSurprises();

/* =========================================
   END SURPRISES SYSTEM
========================================= */
