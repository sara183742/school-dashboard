// تحديث الساعة والتاريخ
function updateDateTime() {

    const now = new Date();

    // الساعة
    const clock = document.getElementById("clock");

    clock.textContent = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    // التاريخ الميلادي
    const gregorianDate = now.toLocaleDateString("ar-SA", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    // التاريخ الهجري
    const hijriDate = now.toLocaleDateString("ar-SA-u-ca-islamic-umalqura", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    document.getElementById("date").innerHTML = `
        ${gregorianDate}
        <br>
        <span style="color:#c5a66b;">${hijriDate}</span>
    `;
}

// تشغيل الساعة مباشرة
updateDateTime();

// تحديث كل ثانية
setInterval(updateDateTime, 1000);
// معرض الصور المتحرك

const slides = [
    {
        image: "pic/pic2.jpg",
        title: "مسيرة العطاء",
        description: "إعداد معلمات يحملن رسالة القرآن الكريم."
    },
    {
        image: "pic/pic3.png",
        title: "رحلة التعلم",
        description: "بالعلم والعمل نرتقي في خدمة كتاب الله."
    },
    {
        image: "pic/pic4.jpg",
        title: "رسالة القرآن",
        description: "نصنع أثرًا يمتد بالعلم والتعليم والعطاء."
    },
    {
        image: "pic/pic5.jpg",
        title: "بيئة تعليمية محفّزة",
        description: "بيئة تُهيّئ معلمات المستقبل لحمل رسالة القرآن الكريم."
    },
    {
        image: "pic/pic6.jpg",
        title: "هوية المكان",
        description: "تقديم خدمات تعليمية وإدارية مساندة تسهم في تطوير العملية التعليمية."
    }
];

let currentSlide = 0;

const slideImage = document.getElementById("slideImage");
const slideTitle = document.getElementById("slideTitle");
const slideDescription = document.getElementById("slideDescription");
const dots = document.querySelectorAll(".slide-dots button");

function showSlide(index) {

    if (index === currentSlide) return;

    slideImage.className = "slide-out";

    setTimeout(() => {

        currentSlide = index;

        slideImage.src = slides[index].image;
        slideTitle.textContent = slides[index].title;
        slideDescription.textContent = slides[index].description;

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
        });

        slideImage.className = "slide-in";

    }, 500);
}

// تغيير الصور تلقائيًا كل 4 ثوانٍ

setInterval(() => {

    let nextSlide = (currentSlide + 1) % slides.length;

    showSlide(nextSlide);

}, 4000);

// التنقل عبر المؤشرات

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
        showSlide(index);
    });

});