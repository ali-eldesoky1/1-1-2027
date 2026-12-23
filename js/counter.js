/* =========================================
   ALI × TOTA
   LOVE COUNTER
========================================= */

/* =========================================
   01 - SETTINGS
========================================= */

// تاريخ بداية الكلام
const relationshipStartDate = new Date("2026-11-12T00:00:00");

/* =========================================
   02 - ELEMENTS
========================================= */

// العناصر اختيارية حتى لا يحدث خطأ
// إذا لم تكن موجودة في HTML

const daysElement = document.getElementById("daysTogether");

const hoursElement = document.getElementById("hoursTogether");

const minutesElement = document.getElementById("minutesTogether");

const secondsElement = document.getElementById("secondsTogether");

/* =========================================
   03 - FORMAT NUMBER
========================================= */

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

/* =========================================
   04 - UPDATE COUNTER
========================================= */

function updateLoveCounter() {
  const currentDate = new Date();

  const difference = currentDate.getTime() - relationshipStartDate.getTime();

  // التأكد من عدم وجود تاريخ مستقبلي

  if (difference < 0) {
    return;
  }

  // حساب الوقت

  const totalSeconds = Math.floor(difference / 1000);

  const days = Math.floor(totalSeconds / 86400);

  const hours = Math.floor((totalSeconds % 86400) / 3600);

  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const seconds = totalSeconds % 60;

  // تحديث HTML

  if (daysElement) {
    daysElement.textContent = days;
  }

  if (hoursElement) {
    hoursElement.textContent = formatNumber(hours);
  }

  if (minutesElement) {
    minutesElement.textContent = formatNumber(minutes);
  }

  if (secondsElement) {
    secondsElement.textContent = formatNumber(seconds);
  }
}

/* =========================================
   05 - START COUNTER
========================================= */

updateLoveCounter();

setInterval(updateLoveCounter, 1000);

/* =========================================
   END LOVE COUNTER
========================================= */
