// Everything on the site that comes from the CV is in this file.
// When the CV changes, edit this file and replace public/resume.pdf.

import type { IconName } from "./components/nodeIcon";

const givenNames = "Pasindu Sandamal";
const surname = "Senanayake";

export const person = {
  givenNames,
  surname,
  name: `${givenNames} ${surname}`,
  shortName: "Sandamal",
  lead: "I train computer vision models and build web and mobile apps.",
  status: "Computing graduate, open to machine learning engineer and full-stack roles.",
  email: "sandamalsenanayake9@gmail.com",
  phone: { label: "+94 77 472 8669", href: "tel:+94774728669" },
  location: "Amitirigala, Sri Lanka",
  linkedin: "https://www.linkedin.com/in/sandamal-senanayake-41b153287/",
  github: "https://github.com/PasinduSandamalSenanayake",
  cv: { href: "/resume.pdf", filename: "Pasindu-Sandamal-Senanayake-CV.pdf" },
};

export const thesis = {
  title: "Paddy disease detection measured from the leaf image quality",
  summary:
    "My undergraduate thesis. A farmer photographs a leaf, and a CNN names the disease. I also built a preprocessing pipeline for the leaf images and measured their quality.",
  results: [
    { value: "82%", label: "accuracy" },
    { value: "0.72", label: "F1-score" },
    { value: "1,800", label: "leaf images" },
    { value: "4", label: "paddy diseases" },
  ],
  steps: [
    {
      title: "Field research",
      icon: "field" as IconName,
      body: "Field surveys and farmer interviews across multiple paddy-growing regions.",
    },
    {
      title: "Preprocessing",
      icon: "adjust" as IconName,
      body: "Noise reduction, contrast enhancement and super-resolution, with image quality assessed using PSNR, SSIM and MSE.",
    },
    {
      title: "Model",
      icon: "model" as IconName,
      body: "CNN models trained to classify 4 paddy diseases from 1,800 leaf images.",
    },
    {
      title: "Mobile app",
      icon: "phone" as IconName,
      body: "An app in Sinhala, Tamil and English that gives farmers an instant prediction from a leaf photo.",
    },
  ],
  stack: "Flutter, Dart, TensorFlow Lite, Firebase and Firestore",
  image: {
    src: "/projects/paddy-guard.webp",
    width: 900,
    height: 1213,
    alt: "Two Paddy Guard screens: a result reading Bacterial Leaf Blight, and the home screen with a Catch the Disease button",
  },
};

export const products = [
  {
    name: "Promodoor",
    body: "A study timer for web and mobile, with revision phases, flashcards and weekly progress analytics.",
    stack: "Next.js, TypeScript, Firebase",
    link: { label: "promodoor.live", href: "https://www.promodoor.live/" },
    image: {
      src: "/projects/promodoor.webp",
      width: 1700,
      height: 835,
      alt: "Promodoor on a laptop, tablet and phone, showing a 21 minute focus timer",
    },
  },
  {
    name: "Learn4Skill Academy",
    body: "A Sinhala e-learning platform with video courses, server-marked quizzes, progress tracking and an admin panel.",
    stack: "Next.js, TypeScript, Firebase",
    link: { label: "learn4skill.academy", href: "https://www.learn4skill.academy/" },
    image: {
      src: "/projects/learn4skill.webp",
      width: 1700,
      height: 1063,
      alt: "Learn4Skill Academy home page with course search and a row of machine learning and n8n courses",
    },
  },
];

export const automation = {
  name: "Automated email routing",
  body: "An n8n workflow that sorts new Gmail messages as they arrive. Invoices get a label, leads go to Slack and urgent emails go to Telegram. Every email is then logged in Google Sheets.",
  stack: "n8n, Gmail, Slack, Telegram, Google Sheets",
  image: {
    src: "/projects/email-routing.webp",
    width: 1720,
    height: 774,
    alt: "The n8n workflow: a Gmail trigger feeds a switch with invoice, lead, urgent and fallback routes. They label the email, post to Slack, message Telegram or label it as other, then merge and append a row to Google Sheets.",
  },
};

// Not on the CV, but kept from the previous version of the site.
export const otherProjects = [
  {
    name: "Volleyball team manager",
    body: "A mobile app that tracks squad payments, team expenses and matches.",
    stack: "Flutter, Dart, Firebase, Firestore, Provider",
    image: { src: "/projects/volleyball.webp", width: 900, height: 896 },
  },
  {
    name: "Movie recommender",
    body: "Pick a film and a machine learning model suggests similar ones.",
    stack: "Python, Streamlit, scikit-learn, Pandas, Matplotlib, NLP",
    image: { src: "/projects/movie-recommender.webp", width: 1200, height: 589 },
  },
];

export const experience: { title: string; place?: string; years: string; detail: string }[] = [
  {
    title: "Freelancer",
    years: "2024 – Present",
    detail: "Websites, mobile apps, machine learning models and automation.",
  },
  {
    title: "Instructor",
    place: "National Institute of Business Management (NIBM), Colombo",
    years: "2024",
    detail: "Taught machine learning, data science and Python, and mentored students through practical projects.",
  },
];

export const education = [
  {
    title: "BSc (Hons) Computing",
    place: "Coventry University, UK (NIBM)",
    years: "2023 – 2025",
    detail: "Second class, upper division",
  },
  {
    title: "Higher National Diploma in Software Engineering",
    place: "National Institute of Business Management (NIBM)",
    years: "2022 – 2023",
    detail: "GPA 3.72",
  },
  {
    title: "Diploma in Software Engineering",
    place: "National Institute of Business Management (NIBM)",
    years: "2021 – 2022",
    detail: "GPA 3.81",
  },
];

export const skills = [
  {
    group: "Machine learning",
    items: "Supervised and unsupervised learning, CNNs, image classification, image preprocessing, model evaluation",
  },
  { group: "ML libraries", items: "PyTorch, TensorFlow, scikit-learn, Pandas, Matplotlib" },
  { group: "Languages", items: "Python, Java, Dart, TypeScript, C, C++" },
  { group: "Web, mobile and automation", items: "Flask, Next.js, React, Tailwind CSS, Flutter, n8n" },
  {
    group: "Databases and tools",
    items: "MySQL, MongoDB, Oracle, Firebase, Git, Jupyter, Google Colab, Power BI",
  },
];

const coursera = "https://www.coursera.org/account/accomplishments/verify/";

export const certificates = [
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI",
    href: `${coursera}BG5MJ13YWM26`,
  },
  { title: "Advanced Learning Algorithms", issuer: "DeepLearning.AI", href: `${coursera}UFUGLFCQ3FRF` },
  {
    title: "Workflow Automation with n8n: Logic, Data & Error Handling",
    issuer: "LearnKartS",
    href: `${coursera}IYA6INDVMCEC`,
  },
  { title: "Excel Basics for Data Analysis", issuer: "IBM", href: `${coursera}FXFZJKVP9VWC` },
  { title: "Python for Data Science, AI & Development", issuer: "IBM", href: `${coursera}J652PD44BBDC` },
];
