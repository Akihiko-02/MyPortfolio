// Mobile Menu Toggle
const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

if (menuIcon) {
    menuIcon.onclick = () => {
        navLinks.classList.toggle('active');
    };
}

// Translations Dictionary (English, Japanese, Myanmar)
const translations = {
    en: {
        "nav.about": "About",
        "nav.education": "Education",
        "nav.skills": "Skills",
        "nav.projects": "Projects",
        "nav.contact": "Contact",
        "nav.visitGithub": "Visit Github",
        "about.hi": "Hi, I'm",
        "about.role": "Backend Developer",
        "about.downloadCv": "Download CV",
        "about.contact": "Contact",
        "education.title": "Education",
        "education.dagonUni": "Dagon University",
        "education.dagonDesc": "Bachelor of Science in Computer Science. Focused on software development, programming, database systems, and computer technologies.",
        "education.jlptSpan": "Japanese Language",
        "education.jlptDesc": "Japanese Language Proficiency Test (JLPT) N2 certified, demonstrating advanced Japanese reading and communication skills.",
        "education.mbaTitle": "Business Administration",
        "education.mbaDesc": "Studied business management concepts, organizational strategy, and fundamental business administration skills.",
        "education.mscSpan": "MSc (In Progress)",
        "education.mscTitle": "Master's Degree",
        "education.mscDesc": "Currently pursuing a Master's degree, continuing advanced studies and research in the field of computer science.",
        "skills.title": "Skills",
        "projects.title": "Recent Projects",
        "projects.liveDemo": "Live Demo",
        "projects.githubRepo": "Github Repo",
        "projects.seeMore": "See More Projects",
        "contact.title": "Contact Me",
        "contact.submit": "Submit",
        "footer.rights": "© All Rights Reserved | Nanda Shine"
    },
    ja: {
        "nav.about": "自己紹介",
        "nav.education": "学歴",
        "nav.skills": "スキル",
        "nav.projects": "プロジェクト",
        "nav.contact": "お問い合わせ",
        "nav.visitGithub": "Githubを見る",
        "about.hi": "初めまして",
        "about.role": "バックエンド開発者",
        "about.downloadCv": "履歴書をダウンロード",
        "about.contact": "お問い合わせ",
        "education.title": "学歴・資格",
        "education.dagonUni": "ダゴン大学",
        "education.dagonDesc": "コンピュータサイエンス学士。ソフトウェア開発、プログラミング、データベースシステム、コンピュータ技術に重点を置いて学習。",
        "education.jlptSpan": "日本語能力試験",
        "education.jlptDesc": "日本語能力試験（JLPT）N2取得。高度な日本語の読解力およびコミュニケーション能力を証明。",
        "education.mbaTitle": "経営学",
        "education.mbaDesc": "ビジネス管理コンセプト、組織戦略、および基礎的な経営学スキルを習得。",
        "education.mscSpan": "修士課程（在学中）",
        "education.mscTitle": "修士号",
        "education.mscDesc": "現在、コンピュータサイエンス分野の修士号取得に向けて高度な研究を継続中。",
        "skills.title": "スキル",
        "projects.title": "最近のプロジェクト",
        "projects.liveDemo": "ライブデモ",
        "projects.githubRepo": "Githubリポジトリ",
        "projects.seeMore": "もっとプロジェクトを見る",
        "contact.title": "お問い合わせ",
        "contact.submit": "送信する",
        "footer.rights": "© All Rights Reserved | ナンダ・シャイン"
    },
    my: {
        "nav.about": "ကိုယ်ရေးအကျဥ်း",
        "nav.education": "ပညာအရည်အချင်း",
        "nav.skills": "ကျွမ်းကျင်မှုများ",
        "nav.projects": "ပရောဂျက်များ",
        "nav.contact": "ဆက်သွယ်ရန်",
        "nav.visitGithub": "Github သို့သွားရန်",
        "about.hi": "မင်္ဂလာပါ",
        "about.role": "Backend Developer",
        "about.downloadCv": "CV ရယူရန်",
        "about.contact": "ဆက်သွယ်ရန်",
        "education.title": "ပညာအရည်အချင်း",
        "education.dagonUni": "ဒဂုံတက္ကသိုလ်",
        "education.dagonDesc": "ကွန်ပျူတာသိပ္ပံဘွဲ့။ Software Development၊ Programming၊ Database System များနှင့် ကွန်ပျူတာနည်းပညာများကို အထူးပြုလေ့လာခဲ့သည်။",
        "education.jlptSpan": "ဂျပန်ဘာသာစကား",
        "education.jlptDesc": "ဂျပန်ဘာသာစကားအရည်အချင်းစစ်စာမေးပွဲ (JLPT) N2 အဆင့်အောင်မြင်ထားပြီး အဆင့်မြင့်ဂျပန်စာဖတ်ရှုမှုနှင့် ပြောဆိုဆက်ဆံမှုစွမ်းရည်ရှိသည်။",
        "education.mbaTitle": "စီးပွားရေးစီမံခန့်ခွဲမှု",
        "education.mbaDesc": "စီးပွားရေးစီမံခန့်ခွဲမှုဆိုင်ရာ သဘောတရားများ၊ အဖွဲ့အစည်းဆိုင်ရာ မဟာဗျူဟာများနှင့် အခြေခံစီးပွားရေး စီမံခန့်ခွဲမှုစွမ်းရည်များကို လေ့လာခဲ့သည်။",
        "education.mscSpan": "မဟာဘွဲ့ (တက်ရောက်ဆဲ)",
        "education.mscTitle": "မဟာဘွဲ့",
        "education.mscDesc": "လက်ရှိတွင် ကွန်ပျူတာသိပ္ပံဘာသာရပ်ဆိုင်ရာ အဆင့်မြင့်သုတေသနများနှင့် မဟာဘွဲ့ကို ဆက်လက်သင်ယူလျက်ရှိသည်။",
        "skills.title": "ကျွမ်းကျင်မှုများ",
        "projects.title": "လက်ရှိပရောဂျက်များ",
        "projects.liveDemo": "စမ်းသပ်ကြည့်ရန်",
        "projects.githubRepo": "Github Repo",
        "projects.seeMore": "ပရောဂျက်များ ထပ်မံကြည့်ရှုရန်",
        "contact.title": "ဆက်သွယ်ရန်",
        "contact.submit": "ပေးပို့မည်",
        "footer.rights": "© All Rights Reserved | နန္ဒရှိင်း"
    }
};

// Function to set application language
function changeLanguage(lang) {
    // html lang attribute ကို en / ja / my သို့ အလိုအလျောက် ပြောင်းပေးမည်
    document.documentElement.lang = lang;

    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    localStorage.setItem("selectedLanguage", lang);
}

// Event listener for dropdown select
document.addEventListener("DOMContentLoaded", () => {
    const languageSelect = document.getElementById("languageSelect");

    if (languageSelect) {
        // Load saved language or default to English
        const savedLanguage = localStorage.getItem("selectedLanguage") || "en";
        languageSelect.value = savedLanguage;
        changeLanguage(savedLanguage);

        languageSelect.addEventListener("change", (e) => {
            changeLanguage(e.target.value);
        });
    }
});

// Visit Github Button Direct Link
const visitBtn = document.querySelector('.visit-btn');

if (visitBtn) {
    visitBtn.addEventListener('click', () => {
        // Tab အသစ်မှာ ဖွင့်ချင်ရင် target="_blank" ပုံစံ window.open ကို သုံးပါသည်
        window.open('https://github.com/Akihiko-02', '_blank');
    });
}
// JS ကနေ Click Event ကို ဖမ်းပြီး Tab အသစ်ဖြင့် Link ပွင့်စေခြင်း
document.addEventListener("DOMContentLoaded", () => {
    
    // .btn-group ထဲက data-url ပါတဲ့ ခလုတ်အားလုံးကို နှိပ်ရင် အလုပ်လုပ်မည်
    const projectButtons = document.querySelectorAll(".btn-group .btn");

    projectButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetUrl = button.getAttribute("data-url");
            
            if (targetUrl) {
                window.open(targetUrl, "_blank"); // Tab အသစ်ဖြင့် ပွင့်မည်
            } else {
                console.warn("Link မထည့်ရသေးပါ။ data-url ကို စစ်ဆေးပါ။");
            }
        });
    });

});

//CV download

const downloadCvBtn = document.getElementById("downloadCvBtn");
const cvOptions = document.getElementById("cvOptions");

downloadCvBtn.addEventListener("click", () => {
    cvOptions.classList.toggle("show");
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".cv-dropdown")) {
        cvOptions.classList.remove("show");
    }
});
//contact button
document.getElementById("contactSubmit").addEventListener("click", function () {

    const email = document.getElementById("contactEmail").value;

    if (email === "") {
        alert("Please enter your email.");
        return;
    }

    const myEmail = "thawn819@gmail.com";

    const subject = "Contact from Portfolio Website";

    const body = `Hello Nanda Shine,

I would like to contact you.

My email: ${email}
`;

    const gmailUrl =
        `https://mail.google.com/mail/?view=cm&fs=1&to=${myEmail}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, "_blank");
});
