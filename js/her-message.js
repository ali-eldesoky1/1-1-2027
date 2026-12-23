/* =========================================
   ALI × TOTA
   HER MESSAGE - LOCAL STORAGE
========================================= */

const messageForm = document.getElementById("herMessageForm");
const messageInput = document.getElementById("herMessageInput");
const characterCount = document.getElementById("characterCount");
const saveButton = document.getElementById("saveMessage");

const savedMessage = document.getElementById("savedMessage");
const savedMessageText = document.getElementById("savedMessageText");
const savedMessageDate = document.getElementById("savedMessageDate");

const STORAGE_KEY = "aliTotaHerMessage";

// =========================================
// LOAD SAVED MESSAGE
// =========================================

function loadMessage() {
  const savedData = localStorage.getItem(STORAGE_KEY);

  if (!savedData) {
    savedMessage.hidden = true;
    return;
  }

  try {
    const data = JSON.parse(savedData);

    savedMessageText.textContent = data.text;
    savedMessageDate.textContent = data.date;

    savedMessage.hidden = false;
  } catch (error) {
    console.error("Message loading error:", error);
    savedMessage.hidden = true;
  }
}

// =========================================
// CHARACTER COUNTER
// =========================================

function updateCharacterCount() {
  characterCount.textContent = `${messageInput.value.length} / 2000`;
}

messageInput.addEventListener("input", updateCharacterCount);

// =========================================
// SAVE MESSAGE
// =========================================

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const message = messageInput.value.trim();

  if (!message) {
    alert("اكتبي رسالتك الأول ❤️");
    return;
  }

  if (message.length > 2000) {
    alert("الرسالة طويلة جدًا.");
    return;
  }

  const data = {
    text: message,
    date: new Date().toLocaleString("ar-EG", {
      dateStyle: "long",
      timeStyle: "short",
    }),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    loadMessage();

    messageInput.value = "";

    updateCharacterCount();

    alert("تم حفظ رسالتك بنجاح ❤️");
  } catch (error) {
    console.error("Save message error:", error);

    alert("تعذر حفظ الرسالة في المتصفح.");
  }
});

// =========================================
// INITIALIZE
// =========================================

loadMessage();
updateCharacterCount();
