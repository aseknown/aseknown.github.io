const workforceIntegrationPasses = 54;
const persianNumber = new Intl.NumberFormat("fa");

const content = {
  "en": {
    "orchestration": {
      "label": "Engineering case study · 2026",
      "title": "From AI coding assistants to governed engineering.",
      "summary": "I designed a repository-native, instruction-driven engineering workflow for a multi-tenant CRM, preserving context and holding AI-assisted changes to the same architectural and verification standards as conventional development.",
      "metrics": [
        ["15", "Specialized agent roles"],
        ["9", "Lifecycle stages"],
        ["24", "Transition rules"]
      ],
      "workflow": "Designed engineering lifecycle",
      "pillars": [
        ["Architecture and separation of duties", "An orchestrator routes work and preserves state; specialist roles handle architecture, domain, API, persistence and integration. Testing, review and architecture governance are separate responsibilities."],
        ["Context continuity and controlled recovery", "Repository-local task graphs, structured handoffs, decision records and evidence allow interrupted tasks to resume at an explicit state. Blocking, debugging and replanning are part of the workflow."],
        ["Evidence before completion", "Architecture, security, tenant isolation, tests and integration are explicit gates. Sensitive decisions require human authorization, and insufficient verification is a reason to stop rather than declare success."]
      ],
      "resultsTitle": "What the experiment taught me",
      "results": `In the September 2026 historical records, a scoped workforce integration reported ${workforceIntegrationPasses} focused tests passing. A broader run reported 223 passed and 34 failed out of 257 tests; those failures were not independently attributed. Identity integration was blocked when required database and security verification remained insufficient.`,
      "limits": "This is an engineering case study, not an independently validated methodology or a fully enforced runtime. The counts describe the documented design; test outcomes are historical, not freshly executed. The next step is executable state-transition enforcement, consistent task state, evidence bound to changes and measurable quality gates."
    },
    "writing": {
      "profile": "View Medium profile",
      "read": "Read on Medium",
      "language": "English article",
      "articles": [
        {"title": "Moving Beyond JWT: A Practical Introduction to Post-Quantum Cryptography in TypeScript", "date": "Jul 26, 2025", "iso": "2025-07-26", "topic": "Applied cryptography", "body": "An exploration of quantum-resistant signatures and their implications for token-based authentication in TypeScript."},
        {"title": "Microservices architecture in a RESTful application using TypeScript", "date": "Sep 24, 2024", "iso": "2024-09-24", "topic": "Software architecture", "body": "An introduction to dividing a RESTful application into independently deployable services organized around business domains."}
      ]
    },
    "nav": {
      "about": "About",
      "achievements": "Achievements",
      "experience": "Experience",
      "skills": "Skills",
      "contact": "Contact",
      "showcases": "Showcases",
      "writing": "Writing",
      "freelance": "Freelance",
      "personal": "Personal projects"
    },
    "actions": {
      "print": "Print CV · 1 page",
      "live": "Live preview"
    },
    "interface": {
      "skip": "Skip to content",
      "menu": "Menu",
      "switchLanguage": "Switch to Persian",
      "name": "Hossein Samadi",
      "portfolio": "Engineering portfolio",
      "diagram": "System design",
      "layers": "System layers",
      "api": "01 / API",
      "policy": "02 / Access",
      "data": "03 / Data",
      "apiDescription": "Clear API contracts, validation and explicit business rules.",
      "policyDescription": "Identity, role-based permissions and tenant isolation.",
      "dataDescription": "Transaction boundaries, data integrity and auditable records.",
      "explore": "Explore my work",
      "gallery": "Project gallery controls",
      "previous": "Previous project",
      "next": "Next project"
    },
    "hero": {
      "role": "Backend Engineer · System Design · AI Engineering Orchestration",
      "title": "Backend engineer building secure, auditable systems.",
      "summary": "Five years shipping Django and PostgreSQL products with strict access control, explicit transactions and tests for failure paths. I also design governed multi-agent engineering workflows that connect architecture, implementation and verification.",
      "caseStudy": "Explore AI engineering orchestration",
      "resume": "Download résumé",
      "email": "Email me",
      "availability": "Open to senior backend roles — remote or Iran. Working hours: Iran Standard Time (UTC+3:30)."
    },
    "sections": {
      "achievements": {
        "title": "Key Achievements",
        "note": "Engineering milestones across system architecture, software reliability, AI orchestration and product innovation."
      },
      "about": {
        "label": "Profile",
        "title": "Secure boundaries. Maintainable systems.",
        "note": "I connect API design, data isolation and access control to what the product actually needs to do. I use explicit database transactions, clear permission rules and automated tests that cover failure paths, not only the happy path. I have worked across Python/Django backends, React/TypeScript interfaces, desktop and device software, and data systems, which helps me design backends that frontend and operations teams can rely on."
      },
      "experience": {
        "label": "Experience",
        "title": "Professional experience"
      },
      "projects": {
        "label": "Workplace projects",
        "title": "Engineering at work",
        "note": "Production repositories are not all public, so these entries describe the engineering scope rather than exposing private implementation details."
      },
      "university": {
        "label": "2017–2022",
        "title": "University portfolio",
        "note": "Projects completed during university, covering mobile development, computer vision, machine learning and full-stack web systems."
      },
      "skills": {
        "label": "Skills",
        "title": "Working stack"
      },
      "writing": {
        "label": "Technical writing",
        "title": "Ideas in practice.",
        "note": "Independent articles about architecture and applied cryptography."
      },
      "contact": {
        "label": "Contact",
        "title": "Let's talk",
        "note": "I'm open to senior backend roles and selected contract work. The fastest way to reach me is email."
      },
      "showcases": {
        "label": "Personal projects",
        "title": "Independent apps I build.",
        "note": "Apps built independently from my employment and freelance client work."
      },
      "freelance": {
        "label": "Client work",
        "title": "Freelance projects",
        "note": "Client websites and frontend projects from my freelance portfolio. Employer-owned products appear under professional experience."
      }
    },
    "profile": [
      {
        "title": "Current focus",
        "body": "Secure API design, authorization, data isolation, failure-path testing and evidence-driven AI engineering orchestration."
      },
      {
        "title": "Engineering range",
        "body": "React, TypeScript and API integration; C# desktop applications, encrypted serial communication, MQTT and IoT workflows."
      },
      {
        "title": "Education",
        "body": "Zanjan University, 2017–2022. University work included mobile commerce, computer vision, LSTM forecasting and a MERN auction marketplace."
      }
    ],
    "experience": [
      {
        "company": "Greenbank",
        "role": "Software Engineer — Backend (Python/Django)",
        "date": "Jun 2026 — Present",
        "summary": "Modular CRM for customer service, workforce management and business reporting. I own the API, tenant isolation and authorization.",
        "bullets": [
          "Built REST APIs with Python, Django and Django REST Framework, using CQRS-style handlers and explicit database transactions so a failed step does not leave a partial write.",
          "Implemented tenant isolation, onboarding and membership rules so each organisation can only access its own data.",
          "Integrated SSO and centralised role- and policy-based authorization across APIs and command handlers.",
          "Built private attachment upload and authenticated download with file validation and resource-level permissions.",
          "Delivered support metrics, SLA reporting and activity exports, and improved export processing for large date ranges.",
          "Added automated tests for permissions, tenant isolation and failure paths.",
          "Designed and applied a repository-native agent orchestration workflow with explicit lifecycle transitions, architecture governance, persistent handoffs and evidence-based quality gates."
        ],
        "stack": "Python, Django, Django REST Framework, PostgreSQL"
      },
      {
        "company": "NOBKA",
        "role": "Software Engineer",
        "date": "2021 — Jun 2026",
        "summary": "Web interfaces, desktop software and device integrations for electronic products. Scope included administration UIs, a messenger extension and encrypted device communication.",
        "projects": [
          {
            "title": "VOIP System",
            "summary": "Admin interface for configuring a VoIP system.",
            "bullets": [
              "Designed the admin-panel UI.",
              "Implemented the admin dashboard with HTML, CSS and JavaScript."
            ]
          },
          {
            "title": "LTE Modem",
            "summary": "Responsive administration dashboard for a modem product with a large configuration surface.",
            "bullets": [
              "Implemented the responsive admin dashboard with React, Redux and Axios.",
              "Built reusable components such as radio controls, multiselects, inputs, menu buttons and loading states.",
              "Handled complex forms with redux-form and React hooks.",
              "Implemented product pages and nested sub-pages around individual device features.",
              "Separated API calls by feature to keep integrations easier to locate and change.",
              "Defined reducers for loading states and other shared application processes.",
              "Used Git for version control and maintained component-level documentation/comments."
            ]
          },
          {
            "title": "Messenger Chrome Extension",
            "summary": "Browser messenger application with end-to-end encryption requirements.",
            "bullets": [
              "Designed the UI and UX for the messenger application.",
              "Implemented the frontend with TypeScript, React and Chrome Extension Manifest V3.",
              "Worked on SDK flows that validate user key changes and related actions through backend APIs."
            ]
          },
          {
            "title": "AR Research",
            "summary": "Research and prototypes for product marketing and augmented-reality experiences.",
            "bullets": [
              "Prototyped browser-based AR marketing using AR.js to show controllable video on detected targets.",
              "Used Vuforia and Unity to implement a multi-target Android AR prototype.",
              "Prepared product objects in GLB format for AR usage."
            ]
          },
          {
            "title": "FileManager",
            "summary": "Desktop file manager communicating with an encrypted device over serial port.",
            "bullets": [
              "Built the application in C# around encrypted serial-port communication.",
              "Contributed to command design for operations such as copy, encrypt and delete alongside VHDL development.",
              "Parsed serial output to display directories and files.",
              "Worked at byte level to read files from the device into Windows and write files back to the device.",
              "Implemented features including compression and key burning.",
              "Defined use cases, designed UX and implemented a keyboard-friendly file-manager UI."
            ]
          },
          {
            "title": "SPARK",
            "summary": "Parking-lot management product using MQTT for organizations and departments.",
            "bullets": [
              "Categorized user privileges and extracted use cases for each user type.",
              "Designed application lifecycle diagrams in Microsoft Visio.",
              "Designed UX around each user's permission set."
            ]
          }
        ],
        "bullets": [
          "Built React and Redux device-administration interfaces with reusable components, complex forms and feature-based API integration, so a large configuration surface stayed maintainable.",
          "Developed a TypeScript and React messenger extension on Chrome Manifest V3, including backend validation when a user's key changes.",
          "Built a C# file manager for encrypted serial communication and byte-level file transfer between the device and Windows.",
          "Turned permission models and use cases into operational workflows for VoIP, LTE modem, attendance, smart-home and IoT/MQTT products."
        ],
        "stack": "JavaScript, TypeScript, React, Redux, C#"
      }
    ],
    "projects": [
      {
        "title": "CRM Platform",
        "body": "Developed a modular CRM backend supporting customer service operations, workforce management and business reporting. Tenant isolation, SSO, private attachments, SLA reporting and optimised activity exports.",
        "tags": [
          "Python",
          "Django REST Framework",
          "Multi-Tenancy",
          "CQRS",
          "SQL"
        ]
      },
      {
        "title": "Authentication & Authorization",
        "body": "Access-control implementation for enterprise application flows, separating authentication from authorization and combining role permissions with policy and object-level checks where needed.",
        "tags": [
          "RBAC",
          "ABAC",
          "Object permissions",
          "Least privilege"
        ]
      },
      {
        "title": "Kiosk Builder",
        "body": "Software engineering work around kiosk-builder functionality and integration with backend services. Production implementation details remain private.",
        "tags": [
          "Product engineering",
          "Backend integration"
        ]
      },
      {
        "title": "AI Engineering Orchestration",
        "body": "Designed and experimented with a stateful multi-agent engineering framework for a multi-tenant CRM, separating implementation, review and verification. See the case study below for recorded results and limitations.",
        "tags": [
          "Backend architecture",
          "Agents",
          "Orchestration",
          "Quality gates"
        ]
      }
    ],
    "university": [
      {
        "title": "Commerce application",
        "body": "Mobile commerce application implemented with Flutter, Dart and Firebase.",
        "resumeDescription": "Built a mobile shopping app with Flutter, Dart and Firebase."
      },
      {
        "title": "Street-sign recognition",
        "body": "Street-sign recognition project using the YOLO object-detection algorithm.",
        "resumeDescription": "Used YOLO object detection to identify street signs in images."
      },
      {
        "title": "Market forecasting",
        "body": "Market forecasting experiment using artificial intelligence and an LSTM model.",
        "resumeDescription": "Experimented with an LSTM model to forecast market trends."
      },
      {
        "title": "Auction marketplace",
        "body": "Buying and selling application built around an auction core using the MERN stack.",
        "resumeDescription": "Built a MERN web app for buying and selling through auctions."
      }
    ],
    "skills": [
      {
        "title": "Backend",
        "body": "Python, Django, Django REST Framework, PostgreSQL, REST API design, CQRS"
      },
      {
        "title": "Security",
        "body": "Authentication, authorization (RBAC), SSO, policy and object-level permissions, data isolation, input validation"
      },
      {
        "title": "Frontend",
        "body": "React, TypeScript, Redux"
      },
      {
        "title": "Quality",
        "body": "Automated tests for permissions, tenant isolation and failure paths; GitHub Actions; GitLab CI"
      },
      {
        "title": "AI engineering",
        "body": "Multi-agent orchestration, task graphs, finite-state workflows, persistent context, architecture governance, evidence-based gates and human approval"
      },
      {
        "title": "Delivery",
        "body": "Docker, Git, Linux, Cloudflare Pages and D1"
      },
      {
        "title": "Other",
        "body": "Desktop and device software (C#), SQL and NoSQL data systems, AI-assisted engineering"
      }
    ],
    "footer": {
      "line": "Backend engineering · Django · PostgreSQL"
    },
    "freelance": [
      {
        "title": "Online diet website",
        "url": "https://drmostafavidiet.ir/",
        "image": "./assets/previews/dr-937a478e.png",
        "body": "Client website project from my freelance portfolio.",
        "code": null
      },
      {
        "title": "Auto parts store",
        "url": "https://autozafar.ir/",
        "image": "./assets/previews/auto-ca490d1a.png",
        "body": "Client website project from my freelance portfolio.",
        "code": null
      },
      // {
      //   "title": "Car audio system store",
      //   "url": "https://k1system.ir/",
      //   "image": "./assets/previews/k1-f0aee7dd.png",
      //   "body": "Client website project from my freelance portfolio.",
      //   "code": null
      // },
      // {
      //   "title": "Sallivan Store",
      //   "url": "https://sallivanstore.ir/",
      //   "image": "./assets/previews/sali-8b198acb.png",
      //   "body": "Client website project from my freelance portfolio.",
      //   "code": null
      // },
      // {
      //   "title": "ShineMakeup Store",
      //   "url": "https://shinemakeup.ir/",
      //   "image": "./assets/previews/shine-74e4265e.png",
      //   "body": "Client website project from my freelance portfolio.",
      //   "code": null
      // },
      // {
      //   "title": "BamiPet Store",
      //   "url": "https://bamipet.com/",
      //   "image": "./assets/previews/bami-37bf4a2e.png",
      //   "body": "Client website project from my freelance portfolio.",
      //   "code": null
      // },
      // {
      //   "title": "Pawgato",
      //   "url": "https://pawgato.com/",
      //   "image": "./assets/previews/paw-218cc36a.png",
      //   "body": "Client frontend project with dark-mode support.",
      //   "code": "https://github.com/hosseinsam/pawgatoFrontWithDarkmode"
      // }
    ],
    "personal": [
      {
        "title": "GreenProof",
        "featured": true,
        "image": "./assets/illustrations/greenproof.png",
        "caseStudy": {
          "title": "GreenProof — verified nature-impact platform",
          "status": "In development, pre-launch",
          "summary": "GreenProof is a platform where community contributors submit evidence of planting and follow-up care, reviewers approve it under defined rules, and companies receive reports that show what was funded, how it was checked and what the limits are.",
          "role": "Founder and lead engineer. I design the backend, the data model and the verification rules.",
          "points": [
            {
              "title": "Evidence-first data model.",
              "body": "Contribution type, measured quantity and quality are kept separate. A later survival check is a follow-up activity, not a second planted tree."
            },
            {
              "title": "Append-only points ledger.",
              "body": "Contribution recognition (GreenProof Points) is account-bound and non-transferable. Corrections are new entries with a reason, never silent edits."
            },
            {
              "title": "Security audit of my own codebase.",
              "body": "I reviewed authorization, payment flow and certificate integrity, and recorded the findings and remediation plan before any public launch."
            },
            {
              "title": "Product and compliance decision records.",
              "body": "I compared a service-only model, a points-only model and a token model, and chose points-only with measurable stop conditions. I prepared a counsel-review package for a pilot in Belgium and the Netherlands."
            }
          ],
          "stack": "TypeScript, NestJS, PostgreSQL, Prisma, Next.js, Docker",
          "statusNote": "Pre-launch. Not accepting payments. Pilot planning in Belgium and the Netherlands."
        }
      },
      {
        "title": "WORLDSPACE — Spatial Publishing & AR",
        "body": "A bilingual web and Telegram Mini App for publishing 3D models at map coordinates, discovering objects and previewing them through the phone camera. Uses WebXR where supported and an approximate sensor-based fallback elsewhere.",
        "tags": ["Telegram Mini App", "React", "TypeScript", "Three.js", "Leaflet", "WebXR"],
        "url": "https://app8741913550.tgcloud.ai/welcome",
        "image": "./assets/previews/worldspace.png",
        "previewVariants": false,
        "secondaryUrl": "https://t.me/worldarbot?start=object_5",
        "code": "https://github.com/aseknown/ARworld/tree/telegram",
        "fullSource": true
      },
      {
        "title": "UnknownShop — Telegram Marketplace",
        "body": "Independent marketplace for discovering shops and products, with a Telegram Mini App, API and D1-backed order workflow.",
        "tags": [
          "Telegram Mini App",
          "API",
          "Cloudflare D1"
        ],
        "url": "https://telegram-order-shop.pages.dev/",
        "image": "./assets/illustrations/telegram-marketplace.png",
        "secondaryUrl": "https://t.me/aseknownbot?start=_tgr_oEYKXkEyZmNk"
      },
      {
        "title": "PQC JWT Starter",
        "body": "JWT authentication starter exploring post-quantum cryptography concepts.",
        "tags": [
          "TypeScript",
          "JWT",
          "Cryptography"
        ],
        "url": "https://github.com/hosseinsam/pqc-jwt-starter"
      },{
        "title": "Successo",
        "body": "Motivation and personal-growth platform delivered as an independent web application.",
        "tags": [
          "Web application",
          "Product delivery"
        ],
        "url": "https://successomag.ir/",
        "image": "./assets/illustrations/successo.png"
      }
    ],
    "employerProducts": [
      {
        "title": "Titime",
        "image": "./assets/previews/titime-4b78d651.png",
        "url": "https://titime.ir/",
        "body": "Attendance product from my NOBKA portfolio."
      },
      {
        "title": "NOBKA Smart Home",
        "image": "./assets/previews/smart-e1dbe507.png",
        "url": "https://smart.nobka.ir/",
        "body": "Smart-home and IoT product website from my NOBKA portfolio."
      }
    ]
  },
  "fa": {
    "orchestration": {
      "label": "مطالعه موردی مهندسی · ۲۰۲۶",
      "title": "از دستیار کدنویسی تا مهندسی تحت حاکمیت.",
      "summary": "گردش‌کاری مهندسی مبتنی بر دستورالعمل و مستقر در مخزن برای CRM چندمستأجری طراحی کردم که زمینه کار را حفظ می‌کند و تغییرات حاصل از هوش مصنوعی را تابع همان معیارهای معماری و راستی‌آزمایی توسعه متعارف قرار می‌دهد.",
      "metrics": [
        ["۱۵", "نقش تخصصی عامل"],
        ["۹", "مرحله چرخه مهندسی"],
        ["۲۴", "قاعده گذار"]
      ],
      "workflow": "چرخه طراحی‌شده مهندسی",
      "pillars": [
        ["معماری و تفکیک وظایف", "هماهنگ‌کننده وظایف و وضعیت را مدیریت می‌کند؛ نقش‌های تخصصی مسئول معماری، دامنه، API، ذخیره داده و یکپارچه‌سازی هستند. تست، بازبینی و حاکمیت معماری مسئولیت‌های مجزا دارند."],
        ["حفظ زمینه و بازیابی کنترل‌شده", "گراف وظایف، تحویل ساختاریافته، سوابق تصمیم و شواهد در مخزن، ادامه کار متوقف‌شده را از وضعیت مشخص امکان‌پذیر می‌کنند. توقف، رفع اشکال و برنامه‌ریزی مجدد بخشی از گردش‌کار هستند."],
        ["شواهد پیش از تکمیل", "معماری، امنیت، جداسازی مستأجران، تست و یکپارچه‌سازی معیارهای صریح کنترل کیفیت هستند. تصمیم‌های حساس نیازمند تأیید انسانی‌اند و نبود شواهد کافی دلیل توقف است، نه اعلام موفقیت."]
      ],
      "resultsTitle": "درس‌های تجربه عملی",
      "results": `در سوابق تاریخی سپتامبر ۲۰۲۶، یکپارچه‌سازی محدود ماژول مدیریت نیروی کار با ${persianNumber.format(workforceIntegrationPasses)} تست موفق گزارش شد. از ۲۵۷ تست گسترده‌تر، ۲۲۳ موفق و ۳۴ ناموفق بودند؛ علت این شکست‌ها مستقلاً تأیید نشد. یکپارچه‌سازی هویت نیز به دلیل ناکافی بودن راستی‌آزمایی امنیت و پایگاه داده متوقف شد.`,
      "limits": "این تجربه یک مطالعه موردی مهندسی است، نه روشی با اعتبارسنجی مستقل یا موتور اجرایی با اعمال کامل قواعد. اعداد به طراحی مستند و تست‌های تاریخی اشاره دارند، نه اجرای جدید. گام بعدی اعمال اجرایی گذارهای حالت، سازگاری وضعیت وظایف، اتصال شواهد به تغییرات و معیارهای کیفیت قابل اندازه‌گیری است."
    },
    "writing": {
      "profile": "مشاهده حساب Medium",
      "read": "مطالعه در Medium",
      "language": "مقاله انگلیسی",
      "articles": [
        {"title": "فراتر از JWT: مقدمه‌ای کاربردی بر رمزنگاری پساکوانتومی در TypeScript", "date": "۲۶ ژوئیه ۲۰۲۵", "iso": "2025-07-26", "topic": "رمزنگاری کاربردی", "body": "بررسی امضاهای مقاوم در برابر محاسبات کوانتومی و تأثیر آن‌ها بر احراز هویت مبتنی بر توکن در TypeScript."},
        {"title": "معماری میکروسرویس در یک اپلیکیشن RESTful با TypeScript", "date": "۲۴ سپتامبر ۲۰۲۴", "iso": "2024-09-24", "topic": "معماری نرم‌افزار", "body": "مقدمه‌ای بر تفکیک برنامه RESTful به سرویس‌های مستقل قابل استقرار، بر اساس دامنه‌های کسب‌وکار."}
      ]
    },
    "nav": {
      "about": "درباره",
      "achievements": "دستاوردها",
      "experience": "سوابق شغلی",
      "skills": "مهارت‌ها",
      "contact": "ارتباط",
      "showcases": "اپلیکیشن‌ها",
      "writing": "مقالات",
      "freelance": "پروژه‌های فریلنس",
      "personal": "پروژه‌های شخصی"
    },
    "actions": {
      "print": "چاپ CV انگلیسی · یک صفحه",
      "live": "مشاهده سایت"
    },
    "interface": {
      "skip": "رفتن به محتوا",
      "menu": "منو",
      "switchLanguage": "تغییر زبان به انگلیسی",
      "name": "حسین صمدی",
      "portfolio": "نمونه‌کارهای مهندسی",
      "diagram": "طراحی سیستم",
      "layers": "لایه‌های سیستم",
      "api": "۰۱ / API",
      "policy": "۰۲ / دسترسی",
      "data": "۰۳ / داده",
      "apiDescription": "قراردادهای روشن API، اعتبارسنجی و قواعد صریح کسب‌وکار.",
      "policyDescription": "هویت، مجوزهای مبتنی بر نقش و جداسازی مستأجران.",
      "dataDescription": "مرزهای تراکنش، یکپارچگی داده و سوابق قابل حسابرسی.",
      "explore": "مشاهده نمونه‌کارها",
      "gallery": "کنترل‌های گالری پروژه",
      "previous": "پروژه قبلی",
      "next": "پروژه بعدی"
    },
    "hero": {
      "role": "مهندس بک‌اند · طراحی سیستم · ارکستراسیون مهندسی هوش مصنوعی",
      "title": "مهندس بک‌اند برای سیستم‌های امن و قابل حسابرسی.",
      "summary": "پنج سال ساخت محصولات Django و PostgreSQL با کنترل دسترسی سخت‌گیرانه، تراکنش‌های صریح و تست مسیرهای خطا. همچنین گردش‌کارهای مهندسی چندعاملی طراحی می‌کنم که معماری، پیاده‌سازی و راستی‌آزمایی را به هم متصل می‌کنند.",
      "caseStudy": "مطالعه ارکستراسیون مهندسی هوش مصنوعی",
      "resume": "دانلود رزومه",
      "email": "ایمیل به من",
      "availability": "آماده نقش‌های ارشد بک‌اند — دورکار یا ایران. ساعت کاری: وقت ایران (UTC+3:30)."
    },
    "sections": {
      "achievements": {
        "title": "دستاوردهای کلیدی",
        "note": "دستاوردهای مهندسی در معماری سیستم، قابلیت اطمینان نرم‌افزار، هماهنگ‌سازی عامل‌های هوش مصنوعی و نوآوری محصول."
      },
      "about": {
        "label": "پروفایل",
        "title": "مرزهای امن. سیستم‌های قابل نگهداری.",
        "note": "طراحی API، جداسازی داده و کنترل دسترسی را به کاری که محصول واقعاً باید انجام دهد وصل می‌کنم. از تراکنش‌های صریح پایگاه داده، قواعد روشن مجوز و تست‌های خودکاری استفاده می‌کنم که مسیر خطا را هم می‌پوشانند، نه فقط مسیر موفق. روی بک‌اند Python/Django، رابط React/TypeScript، نرم‌افزار دسکتاپ و دستگاه، و سیستم‌های داده کار کرده‌ام؛ این دامنه کمک می‌کند بک‌اندی طراحی کنم که تیم فرانت‌اند و عملیات بتوانند به آن تکیه کنند."
      },
      "experience": {
        "label": "تجربه",
        "title": "سوابق شغلی"
      },
      "projects": {
        "label": "پروژه‌های سازمانی",
        "title": "مهندسی در محیط کار",
        "note": "همه مخازن محیط تولید عمومی نیستند؛ بنابراین این بخش حوزه مهندسی را توضیح می‌دهد و وارد جزئیات خصوصی پیاده‌سازی نمی‌شود."
      },
      "university": {
        "label": "۲۰۱۷–۲۰۲۲",
        "title": "پروژه‌های دانشگاه",
        "note": "پروژه‌های دوره دانشگاه در حوزه موبایل، بینایی ماشین، یادگیری ماشین و سیستم‌های وب فول‌استک."
      },
      "skills": {
        "label": "مهارت‌ها",
        "title": "فناوری‌های کاری"
      },
      "writing": {
        "label": "نوشته‌های فنی",
        "title": "ایده‌ها در عمل.",
        "note": "مقالات مستقل درباره معماری نرم‌افزار و رمزنگاری کاربردی."
      },
      "contact": {
        "label": "ارتباط",
        "title": "صحبت کنیم",
        "note": "برای نقش‌های ارشد بک‌اند و همکاری قراردادیِ انتخاب‌شده آماده‌ام. سریع‌ترین راه ارتباط، ایمیل است."
      },
      "showcases": {
        "label": "پروژه‌های شخصی",
        "title": "اپلیکیشن‌های مستقل من.",
        "note": "اپلیکیشن‌هایی مستقل از سوابق شغلی و پروژه‌های مشتریان فریلنس."
      },
      "freelance": {
        "label": "پروژه‌های مشتریان",
        "title": "پروژه‌های فریلنس",
        "note": "وب‌سایت‌های مشتریان و پروژه‌های فرانت‌اند از مجموعه فریلنس من. محصولات سازمانی در بخش سوابق شغلی آمده‌اند."
      }
    },
    "profile": [
      {
        "title": "تمرکز فعلی",
        "body": "طراحی امن API، مجوزدهی، جداسازی داده، تست مسیر خطا و ارکستراسیون مهندسی هوش مصنوعی مبتنی بر شواهد."
      },
      {
        "title": "دامنه تجربه",
        "body": "React، TypeScript و اتصال API؛ برنامه‌های دسکتاپ C#، ارتباط سریال رمزنگاری‌شده، MQTT و گردش‌کارهای IoT."
      },
      {
        "title": "تحصیلات",
        "body": "دانشگاه زنجان، ۲۰۱۷ تا ۲۰۲۲. پروژه‌های دانشگاه شامل تجارت موبایل، بینایی ماشین، پیش‌بینی LSTM و مارکت‌پلیس مزایده با MERN بوده است."
      }
    ],
    "experience": [
      {
        "company": "Greenbank",
        "role": "مهندس نرم‌افزار — بک‌اند (Python/Django)",
        "date": "ژوئن ۲۰۲۶ — اکنون",
        "summary": "CRM ماژولار برای خدمات مشتری، مدیریت نیروی کار و گزارش کسب‌وکار. مسئولیت API، جداسازی داده سازمان‌ها و مجوزدهی با من است.",
        "bullets": [
          "ساخت REST API با Python، Django و Django REST Framework، با handlerهای به سبک CQRS و تراکنش صریح پایگاه داده، تا شکست یک مرحله نوشتن ناقص باقی نگذارد.",
          "پیاده‌سازی جداسازی tenant، راه‌اندازی و قواعد عضویت تا هر سازمان فقط به داده خودش دسترسی داشته باشد.",
          "یکپارچه‌سازی SSO و مجوزدهی متمرکز مبتنی بر نقش و policy در APIها و command handlerها.",
          "ساخت آپلود خصوصی پیوست و دانلود احراز هویت‌شده با اعتبارسنجی فایل و مجوز در سطح منبع.",
          "ارائه شاخص‌های پشتیبانی، گزارش SLA و خروجی فعالیت‌ها، و بهبود پردازش خروجی برای بازه‌های زمانی بزرگ.",
          "افزودن تست خودکار برای مجوزها، جداسازی tenant و مسیرهای خطا.",
          "طراحی و استفاده از گردش‌کار ارکستراسیون عامل‌ها در مخزن با گذارهای صریح، حاکمیت معماری، تحویل پایدار وظایف و کنترل کیفیت مبتنی بر شواهد."
        ],
        "stack": "Python, Django, Django REST Framework, PostgreSQL"
      },
      {
        "company": "NOBKA",
        "role": "مهندس نرم‌افزار",
        "date": "۲۰۲۱ — ژوئن ۲۰۲۶",
        "summary": "رابط وب، نرم‌افزار دسکتاپ و اتصال دستگاه برای محصولات الکترونیکی. دامنه کار شامل پنل مدیریت، افزونه پیام‌رسان و ارتباط رمزنگاری‌شده با دستگاه بود.",
        "projects": [
          {
            "title": "VOIP System",
            "summary": "پنل مدیریتی برای پیکربندی سیستم VoIP.",
            "bullets": [
              "طراحی UI پنل مدیریت.",
              "پیاده‌سازی داشبورد با HTML، CSS و JavaScript."
            ]
          },
          {
            "title": "LTE Modem",
            "summary": "داشبورد مدیریتی واکنش‌گرا برای محصول مودم با بخش‌های تنظیماتی متعدد.",
            "bullets": [
              "پیاده‌سازی داشبورد با React، Redux و Axios.",
              "ساخت کامپوننت‌های قابل استفاده مجدد مانند Radio، Multiselect، Input، Menu Button و Loading.",
              "مدیریت فرم‌های پیچیده با redux-form و hookهای React.",
              "پیاده‌سازی صفحات هر قابلیت و زیرصفحه‌های مرتبط.",
              "تفکیک API callهای هر قابلیت برای نگهداری و تغییر آسان‌تر.",
              "تعریف reducerهای جدا برای loading و فرایندهای مشترک.",
              "استفاده از Git برای version control و مستندسازی کامپوننت‌ها."
            ]
          },
          {
            "title": "Messenger Chrome Extension",
            "summary": "پیام‌رسان مرورگر با نیازمندی رمزنگاری end-to-end.",
            "bullets": [
              "طراحی UI و UX پیام‌رسان.",
              "پیاده‌سازی فرانت‌اند با TypeScript، React و Chrome Extension Manifest V3.",
              "کار روی جریان‌های SDK برای اعتبارسنجی تغییر کلید کاربران و عملیات مرتبط از طریق APIهای بک‌اند."
            ]
          },
          {
            "title": "AR Research",
            "summary": "تحقیق و نمونه‌سازی برای بازاریابی محصول با واقعیت افزوده.",
            "bullets": [
              "نمونه‌سازی Web AR با AR.js برای نمایش ویدئوی قابل کنترل روی target مشخص.",
              "استفاده از Vuforia و Unity برای ساخت نمونه Android چند target.",
              "آماده‌سازی مدل‌های محصول با فرمت GLB."
            ]
          },
          {
            "title": "FileManager",
            "summary": "فایل‌منیجر دسکتاپ برای ارتباط با دستگاه رمزنگاری‌شده از طریق serial port.",
            "bullets": [
              "پیاده‌سازی برنامه با C# و ارتباط serial رمزنگاری‌شده.",
              "همکاری در طراحی commandهایی مانند copy، encrypt و delete در کنار توسعه VHDL.",
              "parse کردن خروجی serial برای نمایش directory و file.",
              "کار در سطح byte برای خواندن فایل از دستگاه در Windows و نوشتن فایل روی دستگاه.",
              "پیاده‌سازی قابلیت‌هایی مانند compression و key burning.",
              "استخراج use case، طراحی UX و ساخت UI با hotkeyهای لازم برای فایل‌منیجر."
            ]
          },
          {
            "title": "SPARK",
            "summary": "محصول مدیریت پارکینگ سازمان‌ها و دپارتمان‌ها با MQTT.",
            "bullets": [
              "دسته‌بندی سطح دسترسی کاربران و استخراج use case هر نوع کاربر.",
              "طراحی نمودار چرخه عمر برنامه با Microsoft Visio.",
              "طراحی UX بر اساس permission هر کاربر."
            ]
          }
        ],
        "bullets": [
          "ساخت رابط مدیریت دستگاه با React و Redux، کامپوننت‌های قابل استفاده مجدد، فرم‌های پیچیده و اتصال API بر اساس قابلیت، تا سطح تنظیمات گسترده قابل نگهداری بماند.",
          "توسعه افزونه پیام‌رسان با TypeScript و React روی Chrome Manifest V3، شامل اعتبارسنجی بک‌اند هنگام تغییر کلید کاربر.",
          "ساخت فایل‌منیجر C# برای ارتباط سریال رمزنگاری‌شده و انتقال فایل در سطح بایت بین دستگاه و ویندوز.",
          "تبدیل مدل مجوز و use case به گردش‌کار عملیاتی برای محصولات VoIP، مودم LTE، حضور و غیاب، خانه هوشمند و IoT/MQTT."
        ],
        "stack": "JavaScript, TypeScript, React, Redux, C#"
      }
    ],
    "projects": [
      {
        "title": "CRM Platform",
        "body": "توسعه بک‌اند ماژولار CRM برای عملیات خدمات مشتری، مدیریت نیروی کار و گزارش‌های کسب‌وکار. جداسازی tenant، SSO، پیوست خصوصی، گزارش SLA و خروجی بهینه فعالیت‌ها.",
        "tags": [
          "Python",
          "Django REST Framework",
          "Multi-Tenancy",
          "CQRS",
          "SQL"
        ]
      },
      {
        "title": "Authentication & Authorization",
        "body": "پیاده‌سازی کنترل دسترسی برای جریان‌های سازمانی با جداسازی authentication از authorization و ترکیب role permission با policy و object-level check در صورت نیاز.",
        "tags": [
          "RBAC",
          "ABAC",
          "Object permissions",
          "Least privilege"
        ]
      },
      {
        "title": "Kiosk Builder",
        "body": "فعالیت مهندسی نرم‌افزار روی قابلیت‌های kiosk builder و اتصال آن به سرویس‌های بک‌اند. جزئیات محیط تولید خصوصی است.",
        "tags": [
          "Product engineering",
          "Backend integration"
        ]
      },
      {
        "title": "ارکستراسیون مهندسی هوش مصنوعی",
        "body": "طراحی و تجربه عملی چارچوب مهندسی چندعاملی حالت‌مند برای CRM چندمستأجری با جداسازی پیاده‌سازی، بازبینی و راستی‌آزمایی. نتایج ثبت‌شده و محدودیت‌ها در مطالعه موردی پایین آمده‌اند.",
        "tags": [
          "Backend architecture",
          "Agents",
          "Orchestration",
          "Quality gates"
        ]
      }
    ],
    "university": [
      {
        "title": "Commerce application",
        "body": "اپلیکیشن تجارت موبایل با Flutter، Dart و Firebase."
      },
      {
        "title": "Street-sign recognition",
        "body": "پروژه تشخیص تابلوهای خیابانی با الگوریتم object detection مدل YOLO."
      },
      {
        "title": "Market forecasting",
        "body": "آزمایش پیش‌بینی بازار با هوش مصنوعی و مدل LSTM."
      },
      {
        "title": "Auction marketplace",
        "body": "سیستم خرید و فروش مبتنی بر هسته مزایده با MERN stack."
      }
    ],
    "skills": [
      {
        "title": "بک‌اند",
        "body": "Python، Django، Django REST Framework، PostgreSQL، طراحی REST API، CQRS"
      },
      {
        "title": "امنیت",
        "body": "احراز هویت، مجوزدهی (RBAC)، SSO، مجوز policy و سطح object، جداسازی داده، اعتبارسنجی ورودی"
      },
      {
        "title": "فرانت‌اند",
        "body": "React، TypeScript، Redux"
      },
      {
        "title": "کیفیت",
        "body": "تست خودکار مجوزها، جداسازی tenant و مسیرهای خطا؛ GitHub Actions؛ GitLab CI"
      },
      {
        "title": "مهندسی هوش مصنوعی",
        "body": "ارکستراسیون چندعاملی، گراف وظایف، ماشین حالت، حفظ زمینه، حاکمیت معماری، کنترل کیفیت مبتنی بر شواهد و تأیید انسانی"
      },
      {
        "title": "تحویل",
        "body": "Docker، Git، Linux، Cloudflare Pages و D1"
      },
      {
        "title": "سایر",
        "body": "نرم‌افزار دسکتاپ و دستگاه (C#)، سیستم‌های داده SQL و NoSQL، مهندسی با کمک هوش مصنوعی"
      }
    ],
    "footer": {
      "line": "مهندسی بک‌اند · Django · PostgreSQL"
    },
    "freelance": [
      {
        "title": "وب‌سایت رژیم آنلاین",
        "url": "https://drmostafavidiet.ir/",
        "image": "./assets/previews/dr-937a478e.png",
        "body": "پروژه وب‌سایت مشتری از مجموعه کارهای فریلنس من.",
        "code": null
      },
      {
        "title": "فروشگاه لوازم خودرو",
        "url": "https://autozafar.ir/",
        "image": "./assets/previews/auto-ca490d1a.png",
        "body": "پروژه وب‌سایت مشتری از مجموعه کارهای فریلنس من.",
        "code": null
      },
      {
        "title": "فروشگاه سیستم صوتی خودرو",
        "url": "https://k1system.ir/",
        "image": "./assets/previews/k1-f0aee7dd.png",
        "body": "پروژه وب‌سایت مشتری از مجموعه کارهای فریلنس من.",
        "code": null
      },
      {
        "title": "فروشگاه Sallivan",
        "url": "https://sallivanstore.ir/",
        "image": "./assets/previews/sali-8b198acb.png",
        "body": "پروژه وب‌سایت مشتری از مجموعه کارهای فریلنس من.",
        "code": null
      },
      {
        "title": "فروشگاه ShineMakeup",
        "url": "https://shinemakeup.ir/",
        "image": "./assets/previews/shine-74e4265e.png",
        "body": "پروژه وب‌سایت مشتری از مجموعه کارهای فریلنس من.",
        "code": null
      },
      // {
      //   "title": "فروشگاه BamiPet",
      //   "url": "https://bamipet.com/",
      //   "image": "./assets/previews/bami-37bf4a2e.png",
      //   "body": "پروژه وب‌سایت مشتری از مجموعه کارهای فریلنس من.",
      //   "code": null
      // },
      // {
      //   "title": "Pawgato",
      //   "url": "https://pawgato.com/",
      //   "image": "./assets/previews/paw-218cc36a.png",
      //   "body": "پروژه فرانت‌اند مشتری با پشتیبانی از حالت تاریک.",
      //   "code": "https://github.com/hosseinsam/pawgatoFrontWithDarkmode"
      // }
    ],
    "personal": [
      {
        "title": "GreenProof",
        "featured": true,
        "image": "./assets/illustrations/greenproof.png",
        "caseStudy": {
          "title": "GreenProof — پلتفرم راستی‌آزمایی اثر طبیعت",
          "status": "در حال توسعه، پیش از انتشار",
          "summary": "GreenProof پلتفرمی است که در آن مشارکت‌کنندگان جامعه شواهد کاشت و مراقبت بعدی را ثبت می‌کنند، بازبین‌ها آن را با قواعد مشخص تأیید می‌کنند، و شرکت‌ها گزارشی می‌گیرند که نشان می‌دهد چه چیزی تأمین مالی شده، چگونه بررسی شده و محدودیت‌ها چیست.",
          "role": "بنیان‌گذار و مهندس اصلی. بک‌اند، مدل داده و قواعد راستی‌آزمایی را طراحی می‌کنم.",
          "points": [
            {
              "title": "مدل داده مبتنی بر شواهد.",
              "body": "نوع مشارکت، مقدار اندازه‌گیری‌شده و کیفیت جدا نگه داشته می‌شوند. بررسی بعدیِ بقا یک فعالیت پیگیری است، نه یک درخت کاشته‌شده دوم."
            },
            {
              "title": "دفتر امتیاز فقط‌افزودنی.",
              "body": "شناسایی مشارکت (امتیاز GreenProof) به حساب وابسته و غیرقابل انتقال است. اصلاح‌ها رکورد جدید با دلیل هستند، نه ویرایش بی‌صدا."
            },
            {
              "title": "ممیزی امنیتی کد خودم.",
              "body": "مجوزدهی، جریان پرداخت و یکپارچگی گواهی را بررسی کردم و یافته‌ها و برنامه اصلاح را پیش از هر انتشار عمومی ثبت کردم."
            },
            {
              "title": "سوابق تصمیم محصول و انطباق.",
              "body": "مدل فقط‌خدمت، مدل فقط‌امتیاز و مدل توکن را مقایسه کردم و فقط‌امتیاز را با شرط‌های توقف قابل اندازه‌گیری انتخاب کردم. بسته بررسی وکیل را برای پایلوت در بلژیک و هلند آماده کردم."
            }
          ],
          "stack": "TypeScript, NestJS, PostgreSQL, Prisma, Next.js, Docker",
          "statusNote": "پیش از انتشار. پرداخت قبول نمی‌شود. برنامه‌ریزی پایلوت در بلژیک و هلند.",
          "url": "https://app9104442197.tgcloud.ai/"
        }
      },
      {
        "title": "Successo",
        "body": "پلتفرم انگیزشی و رشد فردی که به‌عنوان یک اپلیکیشن وب مستقل توسعه داده شده است.",
        "tags": [
          "Web application",
          "Product delivery"
        ],
        "url": "https://successomag.ir/",
        "image": "./assets/illustrations/successo.png"
      },
      {
        "title": "WORLDSPACE — انتشار فضایی و واقعیت افزوده",
        "body": "اپلیکیشن دوزبانه وب و تلگرام برای انتشار مدل سه‌بعدی روی نقشه، کشف اشیا و پیش‌نمایش در دوربین گوشی. استفاده از WebXR در دستگاه‌های سازگار و جایگزین تقریبی مبتنی بر حسگر در سایر دستگاه‌ها.",
        "tags": ["Telegram Mini App", "React", "TypeScript", "Three.js", "Leaflet", "WebXR"],
        "url": "https://app8741913550.tgcloud.ai/welcome",
        "image": "./assets/previews/worldspace.png",
        "previewVariants": false,
        "secondaryUrl": "https://t.me/worldarbot?start=object_5",
        "code": "https://github.com/aseknown/ARworld/tree/telegram",
        "fullSource": true
      },
      {
        "title": "UnknownShop — Telegram Marketplace",
        "body": "مارکت‌پلیس مستقل برای کشف فروشگاه‌ها و محصولات، همراه با Telegram Mini App، API و گردش‌کار سفارش مبتنی بر D1.",
        "tags": [
          "Telegram Mini App",
          "API",
          "Cloudflare D1"
        ],
        "url": "https://telegram-order-shop.pages.dev/",
        "image": "./assets/illustrations/telegram-marketplace.png",
        "secondaryUrl": "https://t.me/aseknownbot?start=_tgr_oEYKXkEyZmNk"
      },
      {
        "title": "PQC JWT Starter",
        "body": "پروژه آغازین احراز هویت JWT برای بررسی مفاهیم رمزنگاری پساکوانتومی.",
        "tags": [
          "TypeScript",
          "JWT",
          "Cryptography"
        ],
        "url": "https://github.com/hosseinsam/pqc-jwt-starter"
      }
    ],
    "employerProducts": [
      {
        "title": "Titime",
        "image": "./assets/previews/titime-4b78d651.png",
        "url": "https://titime.ir/",
        "body": "محصول حضور و غیاب از مجموعه کارهای من در NOBKA."
      },
      {
        "title": "NOBKA Smart Home",
        "image": "./assets/previews/smart-e1dbe507.png",
        "url": "https://smart.nobka.ir/",
        "body": "وب‌سایت محصولات خانه هوشمند و IoT از مجموعه کارهای من در NOBKA."
      }
    ]
  }
};

let language = "en";
try { language = localStorage.getItem("portfolio-language") || "en"; } catch { /* storage may be disabled */ }
if (!content[language]) language = "en";
function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function getPath(obj, path) {
  return path.split(".").reduce((value, key) => value?.[key], obj);
}

function applyLanguage() {
  const strings = content[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  document.getElementById("languageButton").textContent = language === "en" ? "FA" : "EN";
  document.getElementById("languageButton").setAttribute("aria-label", strings.interface.switchLanguage);
  document.querySelector(".layer-controls").setAttribute("aria-label", strings.interface.layers);
  document.querySelector(".gallery-controls").setAttribute("aria-label", strings.interface.gallery);
  document.getElementById("galleryPrev").setAttribute("aria-label", strings.interface.previous);
  document.getElementById("galleryNext").setAttribute("aria-label", strings.interface.next);
  document.getElementById("freelanceProjects").setAttribute("aria-label", strings.sections.freelance.title);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getPath(strings, element.dataset.i18n);
    if (typeof value === "string") element.textContent = value;
  });
  const title = document.querySelector(".intro h1");
  const accentStart = strings.hero.title.indexOf(language === "en" ? "auditable systems." : "و قابل حسابرسی.");
  if (accentStart > 0) {
    const accent = document.createElement("span");
    accent.className = "headline-accent";
    accent.textContent = strings.hero.title.slice(accentStart);
    title.replaceChildren(document.createTextNode(strings.hero.title.slice(0, accentStart)), accent);
  }

  renderProfile();
  renderAchievements();
  renderExperience();
  renderProfessionalProjects();
  renderOrchestration();
  renderUniversityProjects();
  renderShowcases();
  renderSkills();
  renderWriting();
  try { localStorage.setItem("portfolio-language", language); } catch { /* the switch still works */ }
  document.dispatchEvent(new Event("portfolio:render"));
}

const lifecycleStages = ["Discover", "Analyze", "Architect", "Plan", "Implement", "Test", "Review", "Integrate", "Complete"];
const articleLinks = {
  "2025-07-26": "https://aseknown.medium.com/moving-beyond-jwt-a-practical-introduction-to-post-quantum-cryptography-in-typescript-df5bc9cb741d",
  "2024-09-24": "https://aseknown.medium.com/microservices-architecture-in-a-restful-application-using-typescript-205d6190cf86"
};

const [specialistRoles, lifecycleStageCount, transitionRules] = content.en.orchestration.metrics.map(([number]) => number);
const publicationCount = content.en.writing.articles.length;
const achievements = {
  orchestration: {
    icon: "workflow", url: "#orchestration", includeInResume: true,
    resumeDescription: `Designed a governed multi-agent framework with ${specialistRoles} specialist agent roles, ${lifecycleStageCount} lifecycle stages and ${transitionRules} workflow transition rules.`,
    en: {
      category: "AI Engineering", title: "AI Engineering & Orchestration",
      description: "Designed a multi-agent engineering framework with specialist roles, lifecycle management, architecture governance and verification gates.",
      metrics: content.en.orchestration.metrics, link: "Read the orchestration case study"
    },
    fa: {
      category: "مهندسی هوش مصنوعی", title: "مهندسی و هماهنگ‌سازی عامل‌های هوش مصنوعی",
      description: "چارچوبی چندعاملی با نقش‌های تخصصی، مدیریت چرخه مهندسی، حاکمیت معماری و معیارهای راستی‌آزمایی طراحی کردم.",
      metrics: content.fa.orchestration.metrics, link: "مطالعه موردی هماهنگ‌سازی عامل‌ها"
    }
  },
  architecture: {
    icon: "layers", url: "#experience", includeInResume: true,
    resumeDescription: "Engineered a modular, multi-tenant CRM backend with tenant isolation, centralized authorization and enterprise access controls.",
    en: {
      category: "System Architecture", title: "Multi-Tenant System Architecture",
      description: "Engineered a modular, tenant-isolated CRM backend for customer service, workforce management, business workflows and reporting.",
      highlights: ["Multi-tenancy", "Modular backend", "Centralized authorization", "Business workflows"],
      link: "Explore CRM experience"
    },
    fa: {
      category: "معماری سیستم", title: "معماری سیستم چندمستأجری",
      description: "بک‌اند ماژولار CRM را با جداسازی داده‌های مستأجران برای خدمات مشتریان، مدیریت نیروی کار، گردش‌کارهای کسب‌وکار و گزارش‌دهی مهندسی کردم.",
      highlights: ["معماری چندمستأجری", "بک‌اند ماژولار", "مجوزدهی متمرکز", "گردش‌کارهای کسب‌وکار"],
      link: "مشاهده سابقه توسعه CRM"
    }
  },
  security: {
    icon: "shield", includeInResume: false,
    resumeDescription: "Implemented SSO, RBAC, policy-based authorization and object-level permissions.",
    en: {
      category: "Software Security", title: "Enterprise Security",
      description: "Implemented enterprise access controls spanning sign-in, role permissions, policy enforcement and checks on individual resources.",
      highlights: ["SSO", "RBAC", "Policy-based authorization", "Object-level permissions"]
    },
    fa: {
      category: "امنیت نرم‌افزار", title: "امنیت سازمانی",
      description: "کنترل دسترسی سازمانی را برای ورود، مجوزهای مبتنی بر نقش، اجرای سیاست‌ها و بررسی دسترسی به هر منبع پیاده‌سازی کردم.",
      highlights: ["ورود یکپارچه (SSO)", "کنترل دسترسی مبتنی بر نقش (RBAC)", "مجوزدهی مبتنی بر سیاست", "مجوز در سطح منبع"]
    }
  },
  reliability: {
    icon: "checklist", url: "#orchestration-evidence", includeInResume: true, resumeLabel: "Software Reliability",
    resumeDescription: `Achieved ${workforceIntegrationPasses} passing tests in a scoped workforce integration test run.`,
    en: {
      category: "Software Quality", title: "Software Reliability",
      description: "Verified backend workflows in a scoped workforce integration test run recorded in September 2026.",
      metrics: [[workforceIntegrationPasses, "passing integration tests"]], link: "Read the test evidence"
    },
    fa: {
      category: "کیفیت نرم‌افزار", title: "قابلیت اطمینان نرم‌افزار",
      description: "گردش‌کارهای بک‌اند در اجرای محدود تست‌های یکپارچگی ماژول مدیریت نیروی کار در سپتامبر ۲۰۲۶ راستی‌آزمایی شدند.",
      metrics: [[persianNumber.format(workforceIntegrationPasses), "تست یکپارچگی موفق"]], link: "مشاهده شواهد تست"
    }
  },
  greenproof: {
    icon: "leaf", url: "#greenproof", includeInResume: true, resumeLabel: "Product Innovation",
    resumeDescription: "Founded and architected GreenProof, a pre-launch environmental verification platform with append-only records and auditable workflows.",
    en: {
      category: "Product Engineering", title: "Product Innovation",
      description: "Founded and architected GreenProof, a pre-launch environmental impact verification platform designed for traceability and auditability.",
      highlights: ["Founder and architect", "Append-only ledger", "Auditable verification", "Environmental technology"],
      link: "Read the GreenProof case study"
    },
    fa: {
      category: "مهندسی محصول", title: "نوآوری محصول",
      description: "GreenProof را بنیان‌گذاری کردم و معماری آن را طراحی کردم. این پلتفرم پیش از انتشار، برای راستی‌آزمایی اثرات زیست‌محیطی با قابلیت ردیابی و حسابرسی طراحی شده است.",
      highlights: ["بنیان‌گذار و معمار", "دفترکل فقط‌افزودنی", "راستی‌آزمایی قابل حسابرسی", "فناوری زیست‌محیطی"],
      link: "مطالعه موردی GreenProof"
    }
  },
  nobkaProducts: {
    icon: "store", url: "https://hosseinsam.github.io/portfolio/", includeInResume: true, resumeLabel: "NOBKA Product Delivery",
    resumeDescription: "Built NOBKA’s responsive IoT storefront and Titime’s WordPress product site, with tutorials for attendance users and administrators.",
    en: {
      category: "Product Engineering", title: "NOBKA Storefront & Attendance Product Site",
      description: "Built the smart.nobka IoT storefront with product structured data and AR unboxing demos. Built Titime’s responsive WordPress product site and produced tutorials for users and administrators.",
      highlights: ["Responsive e-commerce", "Product structured data", "Web AR", "WordPress"],
      link: "View the projects in my old portfolio"
    },
    fa: {
      category: "مهندسی محصول", title: "فروشگاه خانه هوشمند و وب‌سایت حضور و غیاب NOBKA",
      description: "فروشگاه تجهیزات اینترنت اشیای smart.nobka را با داده‌های ساختاریافته محصول و نمایش ویدئوهای جعبه‌گشایی در واقعیت افزوده ساختم. وب‌سایت واکنش‌گرای معرفی محصول Titime را با وردپرس پیاده‌سازی کردم و برای کاربران و مدیران ویدئوهای آموزشی ساختم.",
      highlights: ["فروشگاه واکنش‌گرا", "داده‌های ساختاریافته محصول", "واقعیت افزوده تحت وب", "وردپرس"],
      link: "مشاهده پروژه‌ها در نمونه‌کارهای قبلی"
    }
  },
  hardware: {
    icon: "terminal", includeInResume: false,
    resumeDescription: "Developed a C# Windows file manager for encrypted serial communication and byte-level file transfers.",
    en: {
      category: "Software Engineering", title: "Hardware–Software Integration",
      description: "Developed a C# desktop application for encrypted serial communication and byte-level file transfers between hardware devices and Windows.",
      highlights: ["C#", "Serial communication", "Encrypted transfers", "Hardware integration"]
    },
    fa: {
      category: "مهندسی نرم‌افزار", title: "یکپارچه‌سازی سخت‌افزار و نرم‌افزار",
      description: "برنامه‌ای دسکتاپ با C# برای ارتباط سریال رمزنگاری‌شده و انتقال فایل در سطح بایت میان دستگاه سخت‌افزاری و ویندوز توسعه دادم.",
      highlights: ["C#", "ارتباط سریال", "انتقال رمزنگاری‌شده", "یکپارچه‌سازی سخت‌افزار"]
    }
  },
  publications: {
    icon: "document", includeInResume: false,
    en: {
      category: "Technical Writing", title: "Technical Publications",
      description: "Published practical guides to designing RESTful microservices and exploring post-quantum cryptography in TypeScript.",
      metrics: [[publicationCount, "technical publications"]],
      links: content.en.writing.articles
    },
    fa: {
      category: "نگارش فنی", title: "انتشارات فنی",
      description: "دو راهنمای عملی درباره طراحی ریزخدمت‌های RESTful و بررسی رمزنگاری پساکوانتومی در TypeScript منتشر کردم.",
      metrics: [[persianNumber.format(publicationCount), "مقاله فنی"]],
      links: content.fa.writing.articles
    }
  }
};

function renderAchievements() {
  document.getElementById("achievementGrid").innerHTML = Object.values(achievements).map(item => {
    const { category, title, description, metrics, highlights, link, links } = item[language];
    return `<article class="achievement-card">
      <div class="achievement-category">${projectMark(item.icon)}<p class="kicker">${escapeHtml(category)}</p></div>
      <h3>${escapeHtml(title)}</h3>
      <p class="achievement-description">${escapeHtml(description)}</p>
      ${metrics ? `<ul class="achievement-metrics" role="list">${metrics.map(([number, label]) => `<li><strong>${escapeHtml(number)}</strong> ${escapeHtml(label)}</li>`).join("")}</ul>` : ""}
      ${highlights ? `<ul class="achievement-highlights" role="list">${highlights.map(label => `<li class="tag"><bdi>${escapeHtml(label)}</bdi></li>`).join("")}</ul>` : ""}
      ${item.url ? `<a class="showcase-link achievement-link" href="${escapeAttr(item.url)}">${escapeHtml(link)}</a>` : ""}
      ${links ? `<div class="achievement-links">${links.map(({ iso, title }) => `<a class="showcase-link" href="${escapeAttr(articleLinks[iso])}">${escapeHtml(title)}</a>`).join("")}</div>` : ""}
    </article>`;
  }).join("");
}

function renderOrchestration() {
  const study = content[language].orchestration;
  document.getElementById("orchestrationDetails").innerHTML = `
    <dl class="orchestration-metrics">${study.metrics.map(([number, label]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(number)}</dd></div>`).join("")}</dl>
    <div class="orchestration-workflow">
      <h3>${escapeHtml(study.workflow)}</h3>
      <ol class="workflow-stages" dir="ltr">${lifecycleStages.map((stage, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(stage)}</li>`).join("")}</ol>
    </div>
    <div class="orchestration-pillars">${study.pillars.map(([title, body]) => `<div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(body)}</p></div>`).join("")}</div>
    <div class="orchestration-evidence" id="orchestration-evidence"><h3>${escapeHtml(study.resultsTitle)}</h3><p>${escapeHtml(study.results)}</p><p class="evidence-limit">${escapeHtml(study.limits)}</p></div>`;
}

function renderWriting() {
  const writing = content[language].writing;
  document.getElementById("writingArticles").innerHTML = writing.articles.map(article => `
    <article class="writing-card">
      <p class="kicker">${escapeHtml(article.topic)} · <time datetime="${escapeAttr(article.iso)}">${escapeHtml(article.date)}</time></p>
      <h3><a href="${escapeAttr(articleLinks[article.iso])}" target="_blank" rel="noopener noreferrer">${escapeHtml(article.title)}</a></h3>
      <p>${escapeHtml(article.body)}</p>
      <div class="writing-footer"><span>${escapeHtml(writing.language)}</span><a class="showcase-link" href="${escapeAttr(articleLinks[article.iso])}" target="_blank" rel="noopener noreferrer">${escapeHtml(writing.read)} <span aria-hidden="true">↗</span></a></div>
    </article>`).join("");
}

function renderProfile() {
  document.getElementById("profileGrid").innerHTML = content[language].profile.map((item) => `
    <article class="profile-item">
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.body)}</p>
    </article>
  `).join("");
}

function renderExperience() {
  const root = document.getElementById("experienceList");
  root.innerHTML = content[language].experience.map((item) => {
    const bullets = item.bullets?.length ? `<ul>${item.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}</ul>` : "";
    const projects = item.projects?.length ? `
      <div class="project-details">
        ${item.projects.map((project) => `
          <details>
            <summary>
              <span class="detail-title">${escapeHtml(project.title)}</span>
              <span class="detail-summary">${escapeHtml(project.summary)}</span>
            </summary>
            <div class="detail-body">
              <ul>${project.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}</ul>
            </div>
          </details>
        `).join("")}
      </div>` : "";

    return `
      <article class="experience-item">
        <div class="experience-meta">
          <h3 class="project-title">${projectMark(item.company === 'Greenbank' ? 'layers' : 'terminal')}${escapeHtml(item.company)}</h3>
          <p>${escapeHtml(item.role)}</p>
          <p>${escapeHtml(item.date)}</p>
          ${item.company === 'Greenbank' && publicLink(showcaseLinks.greenbank) ? `<p><a class="showcase-link" href="${escapeAttr(showcaseLinks.greenbank)}" target="_blank" rel="noopener noreferrer">${language === 'en' ? 'Visit Greenbank ↗' : 'مشاهده Greenbank ↗'}</a></p>` : ''}
        </div>
        <div class="experience-body">
          <p>${escapeHtml(item.summary)}</p>
          ${bullets}
          ${item.stack ? `<p class="stack-line"><strong>${language === "en" ? "Stack" : "فناوری"}:</strong> ${escapeHtml(item.stack)}</p>` : ""}
          ${projects}
        </div>
      </article>
    `;
  }).join("");
}

function renderProfessionalProjects() {
  document.getElementById("professionalProjects").innerHTML = content[language].projects.map((item) => `
    <article class="work-row">
      <h3 class="project-title">${projectMark(item.title.includes('Authorization') || item.title.includes('مجوز') ? 'shield' : 'layers')}${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.body)}</p>
      <div class="work-tags">${item.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
    </article>
  `).join("");
}

function renderUniversityProjects() {
  document.getElementById("universityProjects").innerHTML = content[language].university.map((item) => `
    <article class="simple-row">
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.body)}</p>
    </article>
  `).join("");
}

function renderSkills() {
  document.getElementById("skillsGrid").innerHTML = content[language].skills.map((item) => `
    <article class="skill-group">
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.body)}</p>
    </article>
  `).join("");
}

document.getElementById("languageButton").addEventListener("click", () => {
  language = language === "en" ? "fa" : "en";
  applyLanguage();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  mainNav.classList.remove("is-open");
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  mainNav.classList.toggle("is-open", open);
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) closeMenu();
});
window.matchMedia("(min-width: 1041px)").addEventListener("change", closeMenu);

document.getElementById("printButton").addEventListener("click", printResume);
document.getElementById("downloadResume").addEventListener("click", printResume);
document.getElementById("year").textContent = new Date().getFullYear();

renderResume();
applyLanguage();
document.documentElement.classList.add("enhanced");
