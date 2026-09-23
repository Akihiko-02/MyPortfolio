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
        "footer.rights": "© All Rights Reserved | Nanda Shine",
        "projects.catalogTitle": "Catalog System (E-Commerce)",
"projects.catalogDesc": "This project is a simple E-Commerce Catalog System developed to practice backend development using Java Spring Boot. It provides RESTful APIs for retrieving product and category information while using a React frontend to display the data. The primary goal of this project is to strengthen my understanding of Spring Boot architecture, dependency injection, REST API development, database integration, and frontend-backend communication.",

"projects.userManagementTitle": "User Management System",
"projects.userManagementDesc": "A full-stack User Management System developed using Java Spring Boot and React, with a strong focus on authentication and security. The system implements Spring Security and JWT-based authentication to protect REST APIs and manage authenticated user sessions. It includes user registration, login, current user authentication, profile management, password changes, and protected API access. The main goal of this project is to strengthen my understanding of Spring Security, JWT authentication, REST API security, JPA, MySQL, and frontend-backend authentication flow.",

"projects.emsTitle": "Employee Management System (EMS)",
"projects.emsDesc": "A simple Employee Management System developed using Java Spring Boot and React. The system focuses on basic CRUD operations for managing employee information, including creating, viewing, updating, and deleting employees. Spring Data JPA and MySQL are used for database integration, while REST APIs are used for communication between the React frontend and Spring Boot backend. The main goal of this project is to practice full-stack CRUD development and understand frontend-backend integration.",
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
        "footer.rights": "© All Rights Reserved | ナンダ・シャイン",
        "projects.catalogTitle": "カタログシステム（E-Commerce）",
"projects.catalogDesc": "Java Spring Bootを使用したバックエンド開発の練習として作成した、シンプルなE-Commerceカタログシステムです。商品やカテゴリーの情報を取得するREST APIを提供し、Reactフロントエンドでデータを表示します。Spring Bootのアーキテクチャ、依存性注入、REST API開発、データベース連携、フロントエンドとバックエンドの連携について理解を深めることを目的としています。",

"projects.userManagementTitle": "ユーザー管理システム",
"projects.userManagementDesc": "Java Spring BootとReactを使用して開発したフルスタックのユーザー管理システムです。認証とセキュリティを重視しており、Spring SecurityとJWTベースの認証を実装してREST APIを保護しています。ユーザー登録、ログイン、現在のユーザー情報取得、プロフィール管理、パスワード変更、保護されたAPIへのアクセスなどの機能があります。Spring Security、JWT認証、REST APIセキュリティ、JPA、MySQL、フロントエンドとバックエンドの認証フローについて理解を深めることを目的としています。",

"projects.emsTitle": "従業員管理システム（EMS）",
"projects.emsDesc": "Java Spring BootとReactを使用して開発したシンプルな従業員管理システムです。従業員情報の登録、表示、更新、削除などの基本的なCRUD操作を実装しています。データベース連携にはSpring Data JPAとMySQLを使用し、ReactフロントエンドとSpring Bootバックエンドの通信にはREST APIを使用しています。フルスタックCRUD開発とフロントエンド・バックエンド連携について理解を深めることを目的としています。",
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
        "footer.rights": "© All Rights Reserved | နန္ဒရှိင်း",
        "projects.catalogTitle": "Catalog System (E-Commerce)",
"projects.catalogDesc": "Java Spring Boot ကိုအသုံးပြု၍ Backend Development လေ့ကျင့်ရန် တည်ဆောက်ထားသော ရိုးရှင်းသည့် E-Commerce Catalog System ဖြစ်သည်။ Product နှင့် Category အချက်အလက်များကို ရယူရန် REST API များကို အသုံးပြုထားပြီး React Frontend ဖြင့် Data များကို ပြသထားသည်။ Spring Boot Architecture၊ Dependency Injection၊ REST API Development၊ Database Integration နှင့် Frontend-Backend Communication များကို ပိုမိုနားလည်စေရန် ရည်ရွယ်တည်ဆောက်ထားသည်။",

"projects.userManagementTitle": "User Management System",
"projects.userManagementDesc": "Java Spring Boot နှင့် React ကိုအသုံးပြု၍ တည်ဆောက်ထားသော Full-stack User Management System ဖြစ်ပြီး Authentication နှင့် Security ကို အဓိကထားတည်ဆောက်ထားသည်။ Spring Security နှင့် JWT-based Authentication ကို အသုံးပြု၍ REST API များကို ကာကွယ်ထားသည်။ User Registration၊ Login၊ Current User Authentication၊ Profile Management၊ Password Change နှင့် Protected API Access စသည့်လုပ်ဆောင်ချက်များ ပါဝင်သည်။ Spring Security၊ JWT Authentication၊ REST API Security၊ JPA၊ MySQL နှင့် Frontend-Backend Authentication Flow များကို ပိုမိုနားလည်စေရန် ရည်ရွယ်တည်ဆောက်ထားသည်။",

"projects.emsTitle": "Employee Management System (EMS)",
"projects.emsDesc": "Java Spring Boot နှင့် React ကိုအသုံးပြု၍ တည်ဆောက်ထားသော ရိုးရှင်းသည့် Employee Management System ဖြစ်သည်။ Employee အချက်အလက်များကို Create၊ View၊ Update နှင့် Delete ပြုလုပ်နိုင်သည့် အခြေခံ CRUD လုပ်ဆောင်ချက်များကို အဓိကထားတည်ဆောက်ထားသည်။ Database Integration အတွက် Spring Data JPA နှင့် MySQL ကို အသုံးပြုထားပြီး React Frontend နှင့် Spring Boot Backend ဆက်သွယ်ရန် REST API ကို အသုံးပြုထားသည်။ Full-stack CRUD Development နှင့် Frontend-Backend Integration ကို လေ့ကျင့်ရန် ရည်ရွယ်တည်ဆောက်ထားသည်။",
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
