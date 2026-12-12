import user_image from "./user-image.png";
import code_icon from "./code-icon.png";
import code_icon_dark from "./code-icon-dark.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import project_icon from "./project-icon.png";
import project_icon_dark from "./project-icon-dark.png";
import vscode from "./vscode.png";
import firebase from "./firebase.png";
import figma from "./figma.png";
import git from "./git.png";
import mongodb from "./mongodb.png";
import cvat from "./CVAT.png";
import right_arrow_white from "./right-arrow-white.png";
import logo from "./logo.png";
import logo_dark from "./logo_dark.png";
import mail_icon from "./mail_icon.png";
import mail_icon_dark from "./mail_icon_dark.png";
import profile_img from "./profile-img.png";
import download_icon from "./download-icon.png";
import hand_icon from "./hand-icon.png";
import header_bg_color from "./header-bg-color.png";
import moon_icon from "./moon_icon.png";
import sun_icon from "./sun_icon.png";
import arrow_icon from "./arrow-icon.png";
import arrow_icon_dark from "./arrow-icon-dark.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";
import ui_icon from "./ui-icon.png";
import graphics_icon from "./graphics-icon.png";
import right_arrow from "./right-arrow.png";
import send_icon from "./send-icon.png";
import right_arrow_bold from "./right-arrow-bold.png";
import right_arrow_bold_dark from "./right-arrow-bold-dark.png";
import android_icon from "./android-studio-icon.png";
import jupyter_notebook_icon from "./jupyter-notebook-icon.png";
import pytorch_icon from "./pytorch-icon.png";
import tensorflow_icon from "./tensorflow-icon.png";
import kuet_icon from "./KUET.png";
import kngc_icon from "./Kabi-Nazrul-Government-College.png";
import jisc_icon from "./Jatrabari-Ideal-School-&-College.png";
import fb_icon from "./facebook-icon.png";
import fb_icon_dark from "./facebook-icon-dark.png";
import instra_icon from "./instragram-icon.png";
import instra_icon_dark from "./instragram-icon-dark.png";
import ostad_logo from "./Ostad.png";
import transformsAI_logo from "./TransformsAI.png";
import cognifyz_logo from "./Cognifyz.png";
import bitfest_logo from "./Bitfest.png";
import sofof_tech_logo from "./SOFOF-TECH.png";
import upskill_logo from "./Upskill-Consultancy.png";
import ajentica_logo from "./Ajentica.png";
import markopolo_logo from "./Markopolo.jpg";
import magpie_logo from "./Magpie.png";

// ────────────────────────────────────────────────────────────────────────────────────
//  Images and icons can be added here in the same format as above.
// ────────────────────────────────────────────────────────────────────────────────────

export const assets = {
  user_image,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  vscode,
  firebase,
  figma,
  git,
  mongodb,
  cvat,
  right_arrow_white,
  logo,
  logo_dark,
  mail_icon,
  mail_icon_dark,
  profile_img,
  download_icon,
  hand_icon,
  header_bg_color,
  moon_icon,
  sun_icon,
  arrow_icon,
  arrow_icon_dark,
  menu_black,
  menu_white,
  close_black,
  close_white,
  ui_icon,
  graphics_icon,
  right_arrow,
  send_icon,
  right_arrow_bold,
  right_arrow_bold_dark,
  android_icon,
  pytorch_icon,
  tensorflow_icon,
  jupyter_notebook_icon,
  kuet_icon,
  kngc_icon,
  jisc_icon,
  fb_icon,
  fb_icon_dark,
  instra_icon,
  instra_icon_dark,
  ostad_logo,
  transformsAI_logo,
  cognifyz_logo,
  bitfest_logo,
  sofof_tech_logo,
  upskill_logo,
  ajentica_logo,
  markopolo_logo,
  magpie_logo,
};

// ────────────────────────────────────────────────────────────────────────────────────
//  Company Projects (work done at employers). Shown first in the Projects section.
//  Fields: title, company, period, description, category, tech[], logo (static import),
//  optional images[] (public/ paths), optional link + linkLabel (button text, default "GitHub"), optional demo.
//  Without images, the card shows the company logo instead of a slider.
// ────────────────────────────────────────────────────────────────────────────────────

export const companyProjectsData = [
  {
    title: "Magpie: Voice Notes for Asia",
    company: "Markopolo AI",
    period: "2026",
    description:
      "Built Magpie, an omnilingual AI note taker for Android that turns voice recordings into readable notes. Designed first for Asian languages (Bangla, Urdu, Hindi) plus English and code-switching, it shows live captions while recording and produces speaker-identified transcripts, automated meeting minutes, conversation insights (talk time, decisions, action items), a dynamic sentiment curve, and shareable PDF reports.",
    category: "Mobile / AI",
    tech: [
      "Android",
      "Speech-to-Text",
      "Speaker Diarization",
      "LLM Summarization",
      "Sentiment Analysis",
      "Multilingual (Bangla, Urdu, Hindi, English)",
      "Cloud Sync",
    ],
    logo: "/content/Magpie.png",
    bgImage: "/Magpie/01_Magpie_Home.png",
    images: [
      "/Magpie/01_Magpie_Home.png",
      "/Magpie/02_Meeting_Minutes.png",
      "/Magpie/03_Conversation_Intelligence.png",
      "/Magpie/04_Speaker_Transcripts.png",
      "/Magpie/05_Meeting_Intelligence.png",
      "/Magpie/06_Sentiment_Analysis.png",
      "/Magpie/07_Share_Export.png",
    ],
    demo: "/Magpie/Magpie_Demo.mp4",
    link: "https://play.google.com/store/apps/details?id=ai.markopolo.magpie&hl=en",
    linkLabel: "Google Play",
  },
  {
    title: "Forward Deployed AI Solutions",
    company: "Markopolo AI",
    period: "October 2026 – Present",
    description:
      "Developing and deploying production-ready AI solutions for real-world customer use cases: building AI/ML applications, integrating models and AI agents with existing customer systems, building customized workflows, and debugging deployment issues alongside customer and engineering teams.",
    category: "AI / ML",
    tech: ["AI Agents", "LLMs", "System Integration", "Custom Workflows", "Deployment"],
    logo: "/content/Markopolo.jpg",
  },
  {
    title: "E-commerce User Activity Tracking SDK",
    company: "SOFOF TECH",
    period: "May 2025 – August 2026",
    description:
      "A lightweight JavaScript SDK embedded into e-commerce sites to capture the full customer journey (product views, clicks, searches, cart updates, checkout, purchases and custom events) with minimal changes to the host app. It became the data foundation for segmentation, campaigns and user scoring.",
    category: "Data / SDK",
    tech: ["JavaScript", "Event Tracking", "REST APIs"],
    logo: "/content/SOFOF-TECH.png",
  },
  {
    title: "E-commerce Email Marketing Automation",
    company: "SOFOF TECH",
    period: "May 2025 – August 2026",
    description:
      "Behavior-driven email workflows across the customer lifecycle: abandoned cart and checkout recovery, targeted promotions and re-engagement of inactive customers, with logic deciding who gets which message, when, and why.",
    category: "Automation",
    tech: ["Node.js", "Automation Workflows", "Email"],
    logo: "/content/SOFOF-TECH.png",
  },
  {
    title: "Audience Segmentation & Behavioral Scoring",
    company: "SOFOF TECH",
    period: "May 2025 – August 2026",
    description:
      "Dynamic, campaign-specific audience filtering built on user activity, plus a schema-based MongoDB user model that turns raw events into numerical engagement and behavior scores other services can consume quickly.",
    category: "Data",
    tech: ["MongoDB", "Schema Design", "Segmentation", "Scoring"],
    logo: "/content/SOFOF-TECH.png",
  },
  {
    title: "Voice-Based Promotional Automation",
    company: "SOFOF TECH",
    period: "May 2025 – August 2026",
    description:
      "An AI voice agent for promotional outbound calls that holds real conversations instead of playing pre-recorded messages. Built the core agent behavior and conversational flow with ElevenLabs voice generation and Twilio telephony.",
    category: "Conversational AI",
    tech: ["ElevenLabs", "Twilio", "Conversational AI"],
    logo: "/content/SOFOF-TECH.png",
  },
  {
    title: "AI-Powered Hajj Monitoring & Safety System",
    company: "Transforms AI",
    period: "April 2025 – September 2025",
    description:
      "Multi-module CCTV analytics system. I built five modules: security guard detection, buffet and hygiene violation detection with YOLO and Vision-Language Models, low-data cleaner identification, abandoned object detection with automated alerts, and pilgrim headcount.",
    category: "Computer Vision",
    tech: ["YOLO", "Vision-Language Models", "OpenCV", "Video Analytics"],
    logo: "/content/TransformsAI.png",
  },
  {
    title: "AI-Powered Car Showroom Intelligence System",
    company: "Transforms AI",
    period: "April 2025 – September 2025",
    description:
      "Turns showroom CCTV into measurable insights: customer-employee interaction tracking over time, gender detection tuned to the customer population, and customer-vehicle engagement scoring from duration and proximity signals.",
    category: "Computer Vision",
    tech: ["Person Detection", "Interaction Analysis", "Video Tracking", "Scoring"],
    logo: "/content/TransformsAI.png",
  },
];

// ────────────────────────────────────────────────────────────────────────────────────
//  Personal Projects. Add entries in the same format as below.
// ────────────────────────────────────────────────────────────────────────────────────

export const workData = [
  {
    title: "Email Automation Using Trigger.dev ",
    description:
      "Email Automation Using Trigger.dev is an AI-powered automation system that generates personalized user-specific email content and sends automated alerts for abandoned carts and product views. It analyzes user activity to create dynamic, behavior-based campaigns that improve engagement, retention, and conversions.",
    bgImage: "Trigger_Dev/Dash_Board.png",
    images: ["Trigger_Dev/Dash_Board.png",
      "Trigger_Dev/Execution_Automation.png",
      "Trigger_Dev/Event_Based_Execution.png",
      "Trigger_Dev/Automation_Details.png",
      "Trigger_Dev/Email_Template_Abandoned_Cart.png",
      "Trigger_Dev/Email_Template_Product_Promotion.png",
    ],
    category: "Automation",
    tech: [
      "Trigger.dev v3",
      "Node.js",
      "TypeScript",
      "OpenAI",
      "Groq",
      "Llama",
      "Resend ",
      "HTML/CSS",
    ],
    link: "https://github.com/Elin-powS/Email-Automation-Using-Trigger.dev.git",
    demo: "./Dummy_Video.mp4",
  },
  {
    title: "ElinpowS — AI Codebase Chat Assistant",
    description:
      "A dual-app, RAG-powered codebase intelligence interface built using LangGraph and Qdrant for seamless, contextual interactions with entire repositories. The decoupled architecture pairs a high-speed semantic indexing tool with a sleek, dark-themed Gradio chat UI, leveraging Groq for ultra-fast inference and complex architectural troubleshooting. The system includes robust multi-session management and persistent conversation memory to maintain context across separate user sessions. ",
    bgImage: "./ElinpowS_AI_Codebase_Chat_Assistant/ElinpowS_Chat_6.png",
    images: [
      "/ElinpowS_AI_Codebase_Chat_Assistant/ElinpowS_Chat_6.png",
      "/ElinpowS_AI_Codebase_Chat_Assistant/ElinpowS_Chat_1.png",
      "/ElinpowS_AI_Codebase_Chat_Assistant/ElinpowS_Chat_2.png",
      "/ElinpowS_AI_Codebase_Chat_Assistant/ElinpowS_Chat_3.png",
      "/ElinpowS_AI_Codebase_Chat_Assistant/ElinpowS_Chat_4.png",
      "/ElinpowS_AI_Codebase_Chat_Assistant/ElinpowS_Chat_5.png",
      "/ElinpowS_AI_Codebase_Chat_Assistant/ElinpowS_Chat_7.png",
    ],
    category: "AI / ML",
    tech: [
      "Python",
      "Gradio",
      "RAG",
      "LangChain",
      "LangGraph",
      "Qdrant",
      "BAAI/bge-base-en-v1.5",
      "OpenAI",
      "Groq",
    ],
    link: "https://github.com/Elin-powS/ElinpowS_AI_Codebase_Chat_Assistant.git",
    demo: "./Dummy_Video.mp4",
  },
  {
    title: "N8N based Social Media Automation",
    description:
      "An end-to-end AI social media pipeline built with n8n that automates content production from web research to multi-platform publishing. It leverages OpenRouter/Gemini for copywriting and FLUX.1-schnell for image generation, requiring explicit admin content approval via a secure webhook and Gmail API workflow before cross-posting to 5 major platforms.",
    bgImage: "/N8N_Social_Media_Automation/Input_Form.png",
    images: [
      "/N8N_Social_Media_Automation/Input_Form.png",
      "/N8N_Social_Media_Automation/Research_and_Source_Verification.png",
      "/N8N_Social_Media_Automation/Verify_Email.png",

      "/N8N_Social_Media_Automation/Facebook_Post.png",
      "/N8N_Social_Media_Automation/Instagram_Post.png",
      "/N8N_Social_Media_Automation/LinkedIn_Post.png",
      "/N8N_Social_Media_Automation/Twitter_Post.png",
      "/N8N_Social_Media_Automation/Medium_Post.png",
      "/N8N_Social_Media_Automation/Slack_Post.png",

      "/N8N_Social_Media_Automation/Research_and_Source_Verification.png",
    ],
    category: "Automation",
    tech: [
      "n8n",
      "OpenRouter",
      "Gemini API",
      "HuggingFace",
      "JavaScript",
      "Gmail API",
      "Webhooks",
    ],
    link: "https://github.com/Elin-powS/N8N-Social-Media-Automation.git",
    demo: "./Dummy_Video.mp4",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A modern, high-performance developer portfolio built with Next.js and Tailwind CSS. Features an interactive project showcase, optimized App Router architecture, and a serverless contact system integrated with Web3Forms for secure, zero-config email automation.",
    bgImage: "/Porfolio_Screenshot/Home_Light.png",
    images: ["/Porfolio_Screenshot/Home_Light.png",
      "/Porfolio_Screenshot/Home_Dark.png",
      
      "/Porfolio_Screenshot/About_Light.png",
      "/Porfolio_Screenshot/About_Dark.png",
      
      "/Porfolio_Screenshot/Edu_Light.png",
      "/Porfolio_Screenshot/Edu_Dark.png",
      
      "/Porfolio_Screenshot/Project_Dark.png",
      "/Porfolio_Screenshot/Demo_Project_img.png",
      "/Porfolio_Screenshot/Demo_Project_video.png",
      
      "/Porfolio_Screenshot/Publication_Img.png",
      "/Porfolio_Screenshot/Achievements.png",
      "/Porfolio_Screenshot/Experience.png",
      "/Porfolio_Screenshot/Contact.png",
      
      "/Porfolio_Screenshot/Home_Mobile_Light.png",
      "/Porfolio_Screenshot/Home_Navbar_Light.png",
      "/Porfolio_Screenshot/Footer_Mobile_Dark.png"
    ],
    category: "Web",
    tech: ["Next.js", "React", "Tailwind CSS", "Web3Forms", "Vercel"],
    link: "https://github.com/Elin-powS/Swopnile-s-Portfolio.git",
    demo: "./Dummy_Video.mp4",
  },
  {
    title: "Vehicle Rental App",
    description:
      "A feature-rich Android car rental application that allows users to rent vehicles for inter-city and outer-city travel. Includes secure authentication, vehicle browsing, reservation management with accept/decline tracking, user profile management, fare calculation, and an admin panel — all backed by Firebase.",

    bgImage: "/Vehicle_Rental_App/splash_screen.jpg",
    images: [
      "/Vehicle_Rental_App/splash_screen.jpg",
      "/Vehicle_Rental_App/login.jpg",
      "/Vehicle_Rental_App/sign_up.jpg",
      "/Vehicle_Rental_App/forget_password.jpg",

      "/Vehicle_Rental_App/main_activity.jpg",
      "/Vehicle_Rental_App/user_profile.jpg",
      "/Vehicle_Rental_App/edit_profile.jpg",

      "/Vehicle_Rental_App/reservation.jpg",
      "/Vehicle_Rental_App/fare.jpg",
      "/Vehicle_Rental_App/accepted_reservation.jpg",
      "/Vehicle_Rental_App/decline_reservation.jpg",
      "/Vehicle_Rental_App/pending.jpg",

      "/Vehicle_Rental_App/admin.jpg",
      "/Vehicle_Rental_App/user_admin.jpg",
      "/Vehicle_Rental_App/reservation_rec.jpg",
      "/Vehicle_Rental_App/A_or_D.jpg",
    ],
    category: "Mobile",
    tech: [
      "Android",
      "Java",
      "Firebase Authentication",
      "Firebase Realtime Database",
      "Material Design",
    ],
    github: "https://github.com/Elin-powS/Vehicle_Rental_App",
    demo: "./Dummy_Video.mp4",
  },
  {
    title: "MoodRhythm",
    description:
      "An iOS app that curates personalized music playlists based on real-time weather conditions. By blending live weather tracking with intelligent music recommendations, MoodRhythm creates a dynamic soundtrack that matches the atmospheric vibe of your day — whether it's a rainy afternoon or a sunny morning.",
    bgImage: "/MoodRythm/main_page.png",
    images: [
      "/MoodRythm/main_page.png",
      "/MoodRythm/login.png",
      "/MoodRythm/register.png",
      "/MoodRythm/playlist.png",
      "/MoodRythm/music_player.png",
      "/MoodRythm/weather_view.png",
    ],
    category: "iOS",
    tech: ["Swift", "Xcode", "Weather API", "Spotify API"],
    link: "https://github.com/Elin-powS/MoodRythm",
    demo: "./Dummy_Video.mp4",
  },
  {
    title: "Edu Scan",
    description:
      "Smart document scanner for students with ML-powered text extraction and preprocessing pipeline.",
    bgImage: "/work-4.png",
    images: ["/work-4.png"],
    category: "ML",
    tech: ["Python", "OpenCV", "TensorFlow"],
    link: "https://github.com/Elin-powS/System-Project-EduScan_Pro",
    demo: "./Dummy_Video.mp4",
  },
  {
    title: "Vehicle Rental Website",
    description:
      "Full-stack vehicle rental platform built with Laravel featuring bookings, admin dashboard, and payments.",
    bgImage: "/work-3.png",
    images: ["/work-3.png", "/work-2.png"],
    category: "Web",
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    link: "https://github.com/Elin-powS/Vehicle_Rental_Website",
    demo: "./Dummy_Video.mp4",
  },
];

// ────────────────────────────────────────────────────────────────────────────────────
//  Work data can be added here in the same format as above.
// ────────────────────────────────────────────────────────────────────────────────────
export const experienceData = [
  {
    icon: "/content/Markopolo.jpg",
    title: "Markopolo AI",
    description: "Forward Deployed Engineer.\nOctober 2026 – Present",
    link: "",
    detail: {
      role: "Forward Deployed Engineer",
      period: "October 2026 – Present",
      location: "Dhaka, Bangladesh (HQ)",
      summary:
        "Full-time Forward Deployed Engineer at Markopolo AI, working from the company headquarters in Dhaka.",
      projects: [],
      timeline: [
        { date: "October 2026", title: "Joined Markopolo AI", detail: "Started as Forward Deployed Engineer." },
      ],
      techStack: [],
    },
  },
  {
    icon: "/content/Ajentica.png",
    title: "Ajentica",
    description: "Software Engineer I (L2).\nSeptember 2026",
    link: "",
    detail: {
      role: "Software Engineer I (L2)",
      period: "1 September 2026 – 30 September 2026",
      location: "Dhaka, Bangladesh",
      summary:
        "Joined the founding engineering team at Ajentica, an applied AI company building multi-agent, LLM-powered, data-centric systems. I was assigned to the upcoming Lumistry project, which had not yet started during my time there. In the meantime I worked on GorillaHR, the company's in-house project, using the AI-DLC approach and Spec-Driven Development.",
      projects: [
        {
          name: "GorillaHR (In-house Project)",
          description:
            "Worked on GorillaHR, Ajentica's in-house project, while waiting for client work to begin.",
          points: [
            "Followed the AI-DLC (AI-Driven Development Life Cycle) approach to build with AI assistance across the lifecycle.",
            "Practiced Spec-Driven Development: writing specifications first and implementing against them.",
            "Used the project to keep building and sharpening practical engineering skills.",
          ],
          tech: ["AI-DLC", "Spec-Driven Development"],
        },
        {
          name: "Lumistry (upcoming client project)",
          description:
            "A client project in the areas of Vision-Language Models, OpenCV and machine learning. It was still at the pre-kickoff stage during my tenure.",
          points: [
            "Took part in an initial meeting with the client.",
            "Project work had not started before my tenure ended.",
          ],
          tech: ["VLM", "OpenCV", "Machine Learning"],
        },
      ],
      timeline: [
        { date: "1 September 2026", title: "Joined Ajentica", detail: "Started as Software Engineer I (Level 2) in the founding engineering team." },
        { date: "September 2026", title: "Client meeting for Lumistry", detail: "Met the client to discuss the upcoming project; it had not yet started." },
        { date: "30 September 2026", title: "Completed handover", detail: "Formally released after completing handover and clearance." },
      ],
      techStack: ["AI-DLC", "Spec-Driven Development"],
    },
  },
  {
    icon: "/content/SOFOF-TECH.png",
    title: "SOFOF TECH",
    description: "AI Engineer.\nMay 2025 – August 2026",
    link: "",
    detail: {
      role: "AI Engineer",
      period: "May 2025 – August 2026",
      summary:
        "Built AI-powered e-commerce automation and customer-engagement systems: behavior tracking, audience segmentation, marketing automation, customer scoring and conversational voice automation.",
      projects: [
        {
          name: "E-commerce User Activity Tracking SDK",
          description:
            "A lightweight JavaScript SDK embedded into e-commerce sites to capture the customer journey with minimal changes to the host application.",
          points: [
            "Tracked product views, clicks, searches, add-to-cart, cart updates, checkout initiation, purchases, promotions and custom events.",
            "Structured events for downstream analytics, segmentation, personalization and automation services.",
            "Became the data foundation for segmentation, campaigns and user scoring.",
          ],
          tech: ["JavaScript", "Event Tracking", "REST APIs"],
        },
        {
          name: "E-commerce Email Marketing Automation",
          description:
            "Behavior-driven email workflows covering the customer lifecycle, instead of static customer lists.",
          points: [
            "Abandoned cart and abandoned checkout recovery flows.",
            "Targeted promotional campaigns and re-engagement flows for inactive customers.",
            "Logic to decide who receives a message, when, and which behavior triggered it.",
          ],
          tech: ["Automation Workflows", "Email", "Node.js"],
        },
        {
          name: "Automated Audience Filtering & Segmentation",
          description:
            "Dynamically builds campaign audiences from historical and recent user activity.",
          points: [
            "Campaign-specific filter conditions so marketers target by interaction patterns, not manual selection.",
            "Integrated with the marketing automation pipeline: behavior, audience, campaign.",
          ],
          tech: ["MongoDB", "Segmentation", "Automation"],
        },
        {
          name: "Numerical User Profiling & Behavioral Scoring",
          description:
            "Turns raw activity into structured numerical profiles that other services can consume quickly.",
          points: [
            "Schema-based user model on MongoDB for consistent customer and behavior attributes.",
            "Engagement and behavior scores to compare, filter and prioritize users.",
            "Avoids reprocessing large volumes of raw events for frequently needed attributes.",
          ],
          tech: ["MongoDB", "Schema Design", "Scoring"],
        },
        {
          name: "Voice-Based Promotional Automation",
          description:
            "AI voice agent for promotional outbound calls, replacing pre-recorded messages with real conversations.",
          points: [
            "Built the core voice-agent behavior and conversational flow.",
            "Integrated ElevenLabs for voice generation and Twilio for telephony.",
            "Voice-agent component was substantially completed; the full campaign-to-calling pipeline was still in development when I left.",
          ],
          tech: ["ElevenLabs", "Twilio", "Conversational AI"],
        },
      ],
      pipeline: [
        "User Activity",
        "Event Tracking",
        "Behavioral Data",
        "User Scoring",
        "Audience Filtering",
        "Campaign Selection",
        "Automated Communication",
      ],
      timeline: [
        { date: "May 2025", title: "Joined SOFOF TECH", detail: "Started as AI Engineer on the e-commerce automation ecosystem." },
        { date: "August 2026", title: "Voice agent delivered", detail: "Voice-agent component substantially complete; the production calling pipeline continued after my departure." },
      ],
      techStack: ["JavaScript", "Node.js", "MongoDB", "ElevenLabs", "Twilio", "REST APIs", "Automation Workflows"],
    },
  },
  {
    icon: "/content/Upskill-Consultancy.png",
    title: "Upskill Consultancy",
    description:
      "Lead Teacher - Prompt Engineering and AI Automation with no code tools(n8n).\nFebruary 2026 – Present",
    link: "",
    detail: {
      role: "Lead Instructor",
      period: "February 2026 – Present",
      summary:
        "Delivering professional, hands-on AI training for learners based in the United States, focused on building real applications rather than theory alone.",
      projects: [
        {
          name: "AI Automation & Prompt Engineering",
          description:
            "Practical course on prompt design, AI-powered workflows and business automation.",
          points: [
            "Teach effective prompting and using modern AI tools for business and productivity problems.",
            "Guide students in building automations with n8n and AI APIs: content generation, information processing, data transformation and process automation.",
          ],
          tech: ["n8n", "Prompt Engineering", "AI APIs"],
        },
        {
          name: "AI Engineering (Current)",
          description:
            "Foundations for building practical AI and machine-learning applications.",
          points: [
            "Python, ML fundamentals, preprocessing and feature engineering, supervised and unsupervised learning, model evaluation.",
            "Neural networks and deep learning fundamentals.",
            "LLM applications, AI agents, RAG and vector databases, API integration.",
            "Hands-on classes with coding exercises and projects, explained for mixed technical levels.",
          ],
          tech: ["Python", "Machine Learning", "LLMs", "RAG", "AI Agents"],
        },
      ],
      timeline: [
        { date: "February 2026", title: "Started teaching", detail: "Began as Lead Instructor at UpSkill Consultancy." },
        { date: "Present", title: "Two courses running", detail: "AI Automation & Prompt Engineering, and AI Engineering." },
      ],
      techStack: ["Python", "n8n", "Prompt Engineering", "LLMs", "RAG", "Machine Learning"],
    },
  },
  {
    icon: "/content/TransformsAI.png",
    title: "Transforms AI",
    description:
      "Junior AI/ML Engineer - Computer Vision.\nApril 2025 – September 2025",
    link: "",
    detail: {
      role: "Junior AI/ML Engineer – Computer Vision",
      period: "April 2025 – September 2025",
      summary:
        "Worked on two large-scale, real-world computer vision systems built on CCTV video: an AI-powered Hajj monitoring system and a car showroom intelligence platform.",
      projects: [
        {
          name: "AI-Powered Hajj Monitoring & Safety System",
          description:
            "Multi-module system that analyzes CCTV footage to automate monitoring that would otherwise need constant human observation. I developed five modules.",
          points: [
            "Security guard detection: detect people and identify guard personnel in continuous CCTV streams.",
            "Buffet monitoring and hygiene violations: YOLO detection plus Vision-Language Models to flag empty chafing dishes, dirty plates, floor garbage and missing protective equipment, with automatic alerts.",
            "Cleaner identification with little training data: YOLO person detection, upper-body color histogram matching and hash-map reference lookup, without a dedicated classifier.",
            "Abandoned object / dirt / unwanted item detection feeding automated incident alerts.",
            "Pilgrim headcount: person counting with reduced duplicate counts across continuous video.",
          ],
          tech: ["YOLO", "Vision-Language Models", "OpenCV", "Video Analytics"],
        },
        {
          name: "AI-Powered Car Showroom Intelligence System",
          description:
            "Analytics platform that turns customer, employee and vehicle interactions in showroom CCTV into measurable insights.",
          points: [
            "Customer-employee interaction and conversation/meeting tracking over time, not frame by frame.",
            "Gender detection tailored to a Middle Eastern customer population.",
            "Customer-vehicle interaction scoring from duration, proximity and engagement signals.",
            "Contributed to the end-to-end pipeline from raw footage to structured showroom intelligence.",
          ],
          tech: ["Person Detection", "Interaction Analysis", "Scoring Algorithms", "Video Tracking"],
        },
      ],
      timeline: [
        { date: "April 2025", title: "Joined Transforms AI", detail: "Started as Junior AI/ML Engineer during the final year of my degree." },
        { date: "September 2025", title: "Wrapped up", detail: "Completed work on the Hajj monitoring and showroom intelligence systems." },
      ],
      techStack: ["YOLO", "VLMs", "Computer Vision", "Python", "Video Analytics", "Classical CV"],
    },
  },
  {
    icon: "/content/Ostad.png",
    title: "Ostad",
    description:
      "Teaching Assistant - AI Agent Development with No Code Tool for Non-Coders.\n August 2025 – April 2026",
    link: "",
    detail: {
      role: "Teaching Assistant",
      period: "August 2025 – April 2026",
      summary:
        "Supported and mentored learners across 14+ batches in AI and technology programs, from software engineers to complete non-programmers.",
      projects: [
        {
          name: "AI & Technology Training Programs",
          description:
            "Courses: AI Engineering, Machine Learning, AI Automation, and AI Automation for Non-Coders.",
          points: [
            "Assisted instructors in live classes, practical sessions, assignments and projects.",
            "Helped learners debug code, solve implementation issues and build AI-powered apps and automation workflows.",
            "Bridged theory and practice through project-based learning.",
          ],
          tech: ["Machine Learning", "AI Automation", "Python"],
        },
      ],
      timeline: [
        { date: "August 2025", title: "Joined Ostad", detail: "Started as Teaching Assistant." },
        { date: "April 2026", title: "Completed 14+ batches", detail: "Concluded the teaching-assistant role." },
      ],
      techStack: ["Python", "Machine Learning", "AI Automation", "n8n"],
    },
  },
  {
    icon: "/content/Cognifyz.png",
    title: "Cognifyz Technologies",
    description:
      "AI/ML Intern. Worked on various ML assignments, with a focus on AI and data processing.\nFeb 2025 – April 2025",
    link: "",
  },
  {
    icon: "/content/KUET.png",
    title: "Class Representative",
    description:
      "Served as the Class Representative during my first and final years of academic life. \n2020-2021 and 2024-2025",
    link: "",
    detail: {
      role: "Class Representative, KUET CSE",
      period: "2020 – 2021 and 2024 – 2025",
      location: "Khulna University of Engineering & Technology",
      summary:
        "Trusted by my batch to serve as Class Representative in both my first and final years, acting as the link between students, teachers and the department.",
      projects: [
        {
          name: "Student–Faculty Coordination",
          description:
            "Represented my classmates and worked closely with teachers on everyday academic matters.",
          points: [
            "Communicated between students and teachers on class schedules, notices and academic matters.",
            "Raised classmates' concerns and helped resolve them with faculty.",
            "Kept the batch informed and organized throughout the year.",
          ],
          tech: ["Communication", "Coordination", "Leadership"],
        },
        {
          name: "Department Events & Activities",
          description:
            "The CSE department runs many events and programs, and the CR is involved in making them happen.",
          points: [
            "Worked with teachers and the department on organizing events and activities.",
            "Mobilized classmates to participate and helped with arrangements.",
            "Balanced these responsibilities with my own coursework across the first and final years.",
          ],
          tech: ["Event Coordination", "Teamwork", "Responsibility"],
        },
      ],
      timeline: [
        { date: "2020 – 2021", title: "CR, first year", detail: "Served my batch in the first year of the CSE program." },
        { date: "2024 – 2025", title: "CR, final year", detail: "Trusted again to represent the batch in the final year." },
      ],
      techStack: ["Leadership", "Communication", "Coordination", "Teamwork"],
    },
  },
  {
    icon: "/content/Bitfest.png",
    title: "Senior Executive Member, Bitfest 2025",
    description:
      "Played a key role as a Senior Executive Member in KUET CSE’s largest event, Bitfest 2025.",
    link: "",
    detail: {
      role: "Senior Executive Member",
      period: "2025",
      location: "KUET CSE",
      summary:
        "Senior Executive Member for Bitfest 2025, the largest event of KUET CSE. I was part of the three-person team that ran the entire Datathon, and also contributed to other parts of the festival.",
      projects: [
        {
          name: "Bitfest 2025 Datathon",
          description:
            "A three-person team handled the full Datathon, end to end. My responsibilities were sponsorship and the competition itself.",
          points: [
            "Sponsorship: found and secured sponsors for the Datathon.",
            "Dataset: helped prepare the dataset participants worked with.",
            "Competition design: helped create the competition and its problem setup.",
            "Worked closely with the two other organizers to run the event from planning to completion.",
          ],
          tech: ["Sponsorship", "Datasets", "Competition Design", "Event Management"],
        },
        {
          name: "Wider Bitfest Organizing",
          description:
            "Beyond the Datathon, I got involved with other parts of Bitfest alongside the rest of the organizing team.",
          points: [
            "Supported other segments of the festival together with fellow executive members.",
          ],
          tech: ["Teamwork", "Event Management"],
        },
      ],
      timeline: [
        { date: "2025", title: "Senior Executive Member", detail: "Helped organize Bitfest 2025, KUET CSE's largest event, including the Datathon." },
      ],
      techStack: ["Sponsorship", "Datasets", "Competition Design", "Event Management", "Teamwork"],
    },
  },
];

// ────────────────────────────────────────────────────────────────────────────────────
//  Educational Qualification Information
// ────────────────────────────────────────────────────────────────────────────────────
export const educationData = [
  {
    icon: "/content/KUET.png",
    title: "Khulna University of Engineering & Technology",
    description: "BSc in Computer Science and Engineering",
    more_description: " 2020 to 2025 ",
  },
  {
    icon: "/content/Kabi-Nazrul-Government-College.png",
    title: "Kabi Nazrul Government College",
    description: "HSC-Science",
    more_description: "2017 to 2019",
  },
  {
    icon: "/content/Jatrabari-Ideal-School-and-College.png",
    title: "Jatrabari Ideal school and college",
    description: "SSC-Science",
    more_description: "2015 to 2017",
  },
];

// ────────────────────────────────────────────────────────────────────────────────────
//  Educational Information, Expertise and Tools Information , Current Job and Position.
// ────────────────────────────────────────────────────────────────────────────────────

export const infoList = [
  {
    icon: "/content/edu-icon.png",
    iconDark: "/content/edu-icon-dark.png",
    title: "Education",
    description: "BSc in Computer Science and Engineering. ",
    more_description: " Khulna University of Engineering and Technology. ",
  },
  {
    icon: "/content/code-icon.png",
    iconDark: "/content/code-icon-dark.png",
    title: "Languages and Tools",
    description: "C, C++, Python, Java, HTML, CSS, JavaScript",
    more_description:
      "TensorFlow, PyTorch, Scikit-learn, Pandas, NumPy, Matplotlib, LangChain, LangGraph, Trigger.dev, Android Studio, React.js, Next.js, Laravel, Bootstrap, Tailwind CSS, PHP, Xcode, MySQL, Firebase, Oracle, PL/SQL, Git",
  },
  {
    icon: "/content/project-icon.png",
    iconDark: "/content/project-icon-dark.png",
    title: "Forward Deployed Engineer at Markopolo AI",
    description: "Current Role",
    more_description:
      "As a Forward Deployed Engineer at Markopolo AI, I develop and deploy production-ready AI solutions for real-world customer use cases. My responsibilities include building AI/ML applications, integrating models and AI agents with existing systems, developing customized workflows, debugging deployment issues, and working closely with customers and engineering teams to deliver reliable AI solutions.",
  },
];

// ────────────────────────────────────────────────────────────────────────────────────
//  Achievements data can be added here in the same format as above.
// ────────────────────────────────────────────────────────────────────────────────────

export const achievementsData = [
  {
    icon: "/content/edu-icon.png",
    iconDark: "/content/edu-icon-dark.png",
    backgroundImage: "/1701_AuthorCertificate.pdf",
    title: "ICCIT 2025 Presenter & Author",
    description:
      "Peer-reviewed research presentation on Bayesian neural network selection.",
    more_description:
      "December 2025 - Published and presented a comparative research study evaluating Reversible Jump Markov Chain Monte Carlo (RJMCMC) against traditional information criteria (AIC, BIC, HQIC) for optimal neural network architecture selection at the 28th International Conference on Computer and Information Technology (ICCIT 2025).",
    skills_gained:
      "Acquired advanced knowledge in Bayesian trans-dimensional sampling, model uncertainty handling, and neural network architecture optimization.",
  },
  {
    icon: "/content/edu-icon.png",
    iconDark: "/content/edu-icon-dark.png",
    backgroundImage: "/Python-Certificate-1.pdf",
    title: "Programming for Everybody",
    description: "Getting Started with Python. Learn the basics about Python.",
    more_description:
      '22.07.2020 - Completed the Coursera course "Programming for Everybody" which introduced me to the fundamentals of Python, including basic operations, variables, loops, and functions. This course helped me develop a solid foundation in Python programming.',
    skills_gained:
      "Acquired foundational knowledge in Python programming, covering basic operations, variables, loops, and functions.",
  },
  {
    icon: "/content/edu-icon.png",
    iconDark: "/content/edu-icon-dark.png",
    backgroundImage: "/Python-Certificate-2.pdf",
    title: "Python Data Structures",
    description: "Completed Python Data Structures course on Coursera.",
    more_description:
      "29.07.2020 - Successfully completed the Python Data Structures course where I learned how to use various data structures such as lists, tuples, dictionaries, and sets. This course strengthened my problem-solving skills and allowed me to handle data more efficiently.",
    skills_gained:
      "Learned about essential data structures such as lists, tuples, dictionaries, and sets. Gained proficiency in handling and processing data efficiently.",
  },
  {
    icon: "/content/edu-icon.png",
    iconDark: "/content/edu-icon-dark.png",
    backgroundImage: "/CR_Certificate.pdf",
    title: "Class Representative for Department",
    description:
      "Awarded for serving as the Class Representative of my Department.",
    more_description:
      "Represented the class in academic matters, communicating between faculty and students and addressing student concerns. Additionally, I coordinated departmental events, which helped me develop skills in leadership, organization, and communication.",
    skills_gained:
      "Developed strong leadership, communication, and time management skills. Enhanced my ability to manage tasks and communicate effectively in an academic setting.",
  },
  {
    icon: "/content/edu-icon.png",
    iconDark: "/content/edu-icon-dark.png",
    backgroundImage: "/Bitfest_Certificate.pdf",
    title: "Senior Executive Member, Bitfest 2025",
    description:
      "Recognized for my role as a Senior Executive Member in KUET CSE’s largest event, Bitfest 2025.",
    more_description:
      "Contributed to the success of the Datathon event, held for the first time in KUET. I was actively involved in organizing event logistics, overseeing the food committee, and ensuring a smooth operation during the event. This experience taught me event management, collaboration, and leadership in a dynamic environment.",
    skills_gained:
      "Gained experience in event management, teamwork, and strategic planning. Enhanced my organizational skills and problem-solving ability through hands-on participation in a high-scale event.",
  },
  {
    icon: "/content/edu-icon.png",
    iconDark: "/content/edu-icon-dark.png",
    backgroundImage: "/DataHead.pdf",
    title: "Certificate - Team DataHead (4th Place)",
    description: "Awarded for teamwork in Synergy 2024 Datathon.",
    more_description:
      "23.11.2024 - Participated in Synergy 2024 Datathon as a team member of DataHead. We successfully secured 4th place and learned essential data engineering and analysis techniques while solving real-world problems. This competition sparked my passion for data analysis and further solidified my career interest in data engineering.",
    skills_gained:
      "Learned key data engineering and data analysis techniques. Developed an understanding of real-world data challenges and the importance of teamwork and strategic thinking in problem-solving.",
  },
  {
    icon: "/content/edu-icon.png",
    iconDark: "/content/edu-icon-dark.png",
    backgroundImage: "/Intern.pdf",
    title: "Cognifyz Technologies Internship Offer",
    description: "Machine Learning internship offer at Cognifyz Technologies.",
    more_description:
      "27.01.2025 - Received an internship offer from Cognifyz Technologies to work in machine learning. This opportunity enabled me to work on assignments related to AI, machine learning models, and data processing, offering hands-on experience in real-world projects. I gained deeper insights into industry-level problems and further honed my coding and machine learning skills.",
    skills_gained:
      "Completed various assignments focused on machine learning, deepened knowledge in AI and data science, and gained practical experience working on industry-level problems. Further honed skills in coding, data processing, and model evaluation.",
  },
];

// ────────────────────────────────────────────────────────────────────────────────────
//  Publications data and tools data can be added here in the same format as above.
// ────────────────────────────────────────────────────────────────────────────────────

export const publicationsData = [
  {
    title:
      "Livelock in the Agent Harness: Delegation-Induced Liveness Failure in LLM Systems",
    publisher:
      "8th IEEE International Conference on Trust, Privacy and Security in Intelligent Systems and Applications (IEEE TPS 2026) · arXiv:2612.09306",
    issueDate: "2026",
    volume: null,
    pages: null,
    doi: "https://arxiv.org/abs/2612.09306",
    abstract:
      "Agent harnesses increasingly decide when an agent is done using completion checks that rely on delegated external channels. This paper shows that an adversary controlling a single schema-valid endpoint can keep that check from ever passing, trapping the agent in a verification loop until its budget runs out (delegation-induced livelock), without model access or prompt injection. We formalize Adversarial-Induced Liveness Degradation (AILD) and, across five open-source LLMs, two delegation channels (URL tools and RAG) and four operational regimes, show adversarial delegation raises pooled liveness failure from 4.60% to 41.79%. We propose Delegation-based Moving Target Defense (D-MTD), which reduces AILD to 0.0% on the URL channel under enforced regimes, where a simple budget cap is ineffective.",
    tags: [
      "Agentic AI",
      "LLM Security",
      "Liveness",
      "Livelock",
      "AILD",
      "Moving Target Defense",
      "RAG",
    ],
    status: "Accepted",
  },
  {
    title:
      "Reversible Jump MCMC for Neural Network Selection: A Comparative Study Against Information Criteria",
    publisher:
      "2025 28th International Conference on Computer and Information Technology (ICCIT), IEEE",
    issueDate: "2025",
    volume: null,
    pages: "pp. 4272–4277",
    doi: "https://doi.org/10.1109/ICCIT68739.2025.11491545",
    abstract:
      "This paper presents a comparative study of Reversible Jump Markov Chain Monte Carlo (RJMCMC) for neural network model selection against traditional information criteria such as AIC and BIC. The study evaluates the effectiveness of Bayesian model selection techniques in determining optimal neural network architectures while quantifying uncertainty in regression tasks.",
    tags: [
      "Machine Learning",
      "Bayesian Neural Networks",
      "RJMCMC",
      "Model Selection",
      "AIC",
      "BIC",
      "Regression",
    ],
    status: "Published",
  },
];

// ────────────────────────────────────────────────────────────────────────────────────
//  Tools Information can be added here in the same format as above.
// ────────────────────────────────────────────────────────────────────────────────────

export const toolsData = [
  { name: "VS Code", icon: "/content/vscode.png" },
  { name: "Firebase", icon: "/content/firebase.png" },
  { name: "Android Studio", icon: "/content/android-studio-icon.png" },
  { name: "PyTorch", icon: "/content/pytorch-icon.png" },
  { name: "TensorFlow", icon: "/content/tensorflow-icon.png" },
  { name: "Jupyter Notebook", icon: "/content/jupyter-notebook-icon.png" },
  { name: "Figma", icon: "/content/figma.png" },
  { name: "Git", icon: "/content/git.png" },
  { name: "CVAT", icon: "/content/CVAT.png" },
  { name: "MongoDB", icon: "/content/mongodb.png" },
];

// ────────────────────────────────────────────────────────────────────────────────────
//  Header (#home), About text, section intros and footer.
//  These are the defaults; once a database is connected, /admin edits override them.
// ────────────────────────────────────────────────────────────────────────────────────

export const headerData = {
  name: "Aciful Islam Khan",
  title: "Forward Deployed Engineer at Markopolo AI",
  intro:
    "Passionate about Artificial Intelligence, Machine Learning, and AI Automation, I am dedicated to building innovative and intelligent solutions that solve real-world problems. My interests include machine learning model development, AI agents, workflow automation, data scraping, and intelligent system design. By working with modern AI technologies and automation tools, I aim to create scalable, efficient, and impactful systems that enhance productivity, improve user experiences, and drive technological innovation.",
  profileImage: "/content/profile-img.png",
  resumeUrl: "/CV_Aciful_Islam_Khan.pdf",
};

export const aboutData = {
  image: "/content/user-image.png",
  paragraphs: [
    "I completed my undergraduate studies in Computer Science and Engineering at Khulna University of Engineering and Technology (KUET) in August 2025. I currently work full-time as a Forward Deployed Engineer at Markopolo AI in Dhaka, where I work on building and deploying AI-driven software solutions for real-world business and customer-facing applications. My work involves developing machine learning and AI systems, AI-powered automation workflows, data-driven solutions, and intelligent software components, while working closely with real-world requirements to turn AI capabilities into practical and deployable products. I also work with data processing, automation pipelines, AI integrations, and reliable software systems built around modern AI technologies.",
    "Alongside my professional work, I am actively involved in AI education and training. I currently work as a Lead Instructor at UpSkill Consultancy, where I conduct two professional courses for learners in the United States: AI Automation & Prompt Engineering and AI Engineering. My teaching focuses on practical, project-based learning, helping students understand and implement AI technologies beyond theoretical concepts. I guide learners through topics including machine learning, deep learning, LLM-based applications, AI automation, AI agents, APIs, RAG, vector databases, workflow automation, and practical AI engineering. I also support learners in developing real-world AI projects and integrating modern AI technologies into software and business workflows.",
    "Previously, I worked as a Software Engineer I (L2) at Ajentica, where I gained experience in software engineering and product development. Before that, I worked as an AI Engineer at SOFOF TECH, where I developed e-commerce AI and automation systems, including user activity tracking, behavioral scoring, audience segmentation, marketing automation, and voice-based customer engagement systems. I also worked as an AI/ML Engineer specializing in Computer Vision at Transforms AI, where I developed computer vision solutions for Hajj monitoring and car showroom intelligence, including object detection, CCTV analytics, VLM-based monitoring, person identification, interaction analysis, and automated scoring systems. Earlier, I worked as a Teaching Assistant at Ostad, supporting 14+ batches across AI Engineering, Machine Learning, AI Automation, and AI Automation for Non-Coders.",
    "My expertise spans Machine Learning, Deep Learning, Computer Vision, LLM-based applications, AI agents, AI automation, and data-driven software systems. Currently, I am exploring AI-DLC (AI-Driven Development Life Cycle) and Spec-Driven Development, with a particular interest in how AI can be integrated throughout the software development process to make engineering workflows faster, more systematic, reliable, and scalable.",
    "Outside of work, I enjoy football and cricket, along with music and playing the guitar. These interests help me stay creative, balanced, and motivated.",
  ],
};

export const sectionText = {
  education:
    "I completed my undergraduate degree in Computer Science and Engineering from Khulna University of Engineering and Technology in August 2025. During my studies, I gained strong knowledge in programming, software development, problem-solving, as well as Machine Learning (ML) and Artificial Intelligence (AI).",
  projects:
    "Check out my latest projects, including Machine learning models, AI Automation, AI systems, RAG, web applications, mobile apps, and more. These projects demonstrate my versatility and commitment to building impactful solutions across multiple platforms.",
  publications:
    "Peer-reviewed papers, conference proceedings, and preprints spanning Computer Vision, Machine Learning, Artificial Intelligence, Data Science, and Large Language Models (LLMs) — demonstrating my commitment to advancing knowledge through rigorous research and innovation.",
  achievements:
    "Here, I present my certificates for extra-curricular activities and online courses that have helped enhance my skills and knowledge in various fields.",
  experiences:
    "I build AI-driven software across automation, computer vision and applied AI. I currently work as a Forward Deployed Engineer at Markopolo AI. Before that I was an AI Engineer at SOFOF TECH (e-commerce automation and voice agents) and a Junior AI/ML Engineer at Transforms AI (computer vision). I also teach: Lead Instructor at UpSkill Consultancy and former Teaching Assistant at Ostad. Click a card to see the projects and timeline behind each role.",
};

export const footerData = {
  email: "sopnil493@gmail.com",
  displayName: "Aciful Islam Khan",
  facebookUrl: "https://www.facebook.com/acifulislamkhan.swopnile/",
  instagramUrl: "https://www.instagram.com/swopnile_khan/",
  copyright: "© 2026 Aciful Islam Khan. All rights reserved.",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/aciful-islam-khan/" },
    { label: "GitHub", url: "https://github.com/Elin-powS" },
    { label: "LeetCode", url: "https://leetcode.com/u/Elin_powS/" },
    { label: "Codeforces", url: "https://codeforces.com/profile/elin_pows/" },
    { label: "Kaggle", url: "https://www.kaggle.com/acifulsopnil" },
  ],
};
