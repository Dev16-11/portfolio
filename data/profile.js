/**
 * PORTFOLIO CONTENT CONFIG
 * ------------------------
 * Verified details from Dev Parab's profile, GitHub (Dev16-11), and Resume.
 * No fabricated proficiency percentages or unverified metrics.
 */
window.PORTFOLIO_DATA = {
  githubUsername: "Dev16-11",

  profile: {
    initials: "DP",
    name: "Dev Parab",
    headline: "Building Reliable Data & AI Experiences Through Code.",
    roleLine: "Data Analyst · AI/ML & QA Engineer",
    // Editable availability indicator
    availabilityBadge: "Open to Data Analyst & Software Roles (Editable)",
    location: "Ahmedabad, Gujarat, India",
    email: "parabdev1611@gmail.com",
    phone: "+91 7016529571",
    shortBio:
      "B.Tech Information Technology graduate from Indus University, Ahmedabad (9.40 CGPA). Combining Software QA rigor, SQL & Python data pipelines, Power BI/Tableau dashboards, and Hybrid RAG / Machine Learning engineering.",
    aboutParagraphs: [
      "I am a B.Tech Information Technology graduate (9.40 CGPA, Indus University, Ahmedabad; PCM in 11th & 12th) with hands-on experience across Software Quality Assurance, Data Science, and AI/ML engineering.",
      "From executing test cases in Jira at Testscenario, to building Python/SQL pipelines, A/B tests, and Power BI/Tableau dashboards at Fingertips, to developing and QA-testing a Hybrid RAG system at Store Transform, I focus on building systems and insights teams can trust."
    ],
    avatarUrl: "https://avatars.githubusercontent.com/u/203639177?v=4",
    resumeUrl: "assets/resume.pdf",
    socials: [
      { label: "GitHub", url: "https://github.com/Dev16-11", icon: "github", handle: "github.com/Dev16-11" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/dev-1611-parab/", icon: "linkedin", handle: "linkedin.com/in/dev-1611-parab" }
    ]
  },

  heroInterests: [
    "Data Analytics & KPI Dashboards",
    "Python, SQL & ETL Pipelines",
    "Hybrid RAG & Machine Learning",
    "Software QA & Data Validation"
  ],

  verifiedStats: [
    { value: "9.40", label: "B.Tech IT CGPA" },
    { value: "9", label: "Public GitHub Repos" },
    { value: "90.77%", label: "Airline ML Accuracy" },
    { value: "3", label: "Verified Roles / Internships" }
  ],

  skillCategories: [
    "All",
    "Backend Development",
    "Database Management",
    "Programming Languages",
    "CMS / WordPress",
    "Development Tools",
    "Other Technologies"
  ],

  skills: [
    {
      name: "Uvicorn & Gunicorn",
      category: "Backend Development",
      icon: "server",
      description: "Serving Python backend services and Hybrid RAG pipelines in production."
    },
    {
      name: "API Integration & Testing",
      category: "Backend Development",
      icon: "plug",
      description: "Connecting REST APIs, validating payloads, and verifying data accuracy."
    },
    {
      name: "SQL & MySQL",
      category: "Database Management",
      icon: "database",
      description: "Relational queries, joins, aggregations, ETL pipelines, and DBeaver."
    },
    {
      name: "Qdrant Vector Database",
      category: "Database Management",
      icon: "layers",
      description: "Dense vector storage and semantic retrieval for Hybrid RAG architectures."
    },
    {
      name: "Python",
      category: "Programming Languages",
      icon: "terminal",
      description: "Pandas, NumPy, Scikit-learn, data cleaning, preprocessing, and ML modeling."
    },
    {
      name: "SQL",
      category: "Programming Languages",
      icon: "database",
      description: "Structured querying, data transformation, and reporting accuracy checks."
    },
    {
      name: "No CMS / WordPress Listed (Editable)",
      category: "CMS / WordPress",
      icon: "edit",
      description: "Placeholder — add WordPress or CMS experience here if applicable."
    },
    {
      name: "Git & GitHub",
      category: "Development Tools",
      icon: "git",
      description: "Version control, collaborative workflows, and publishing reproducible repos."
    },
    {
      name: "Jira, VS Code & Jupyter",
      category: "Development Tools",
      icon: "wrench",
      description: "Agile defect tracking in Jira, notebook experimentation, and DBeaver."
    },
    {
      name: "Power BI (DAX) & Tableau",
      category: "Other Technologies",
      icon: "chart",
      description: "Data modeling, Power Query, KPI dashboards, and exploratory data analysis."
    },
    {
      name: "Hybrid RAG, BM25 & A/B Testing",
      category: "Other Technologies",
      icon: "sparkles",
      description: "Retrieval-Augmented Generation, hypothesis testing, and QA verification."
    }
  ],

  projectFilters: ["All", "Python", "Machine Learning", "EDA & Visualization", "Data Quality"],

  projects: [
    {
      id: "airline-satisfaction",
      title: "Airline Customer Satisfaction Prediction",
      badge: "ML & EDA",
      subtitle: "End-to-end Decision Tree classification pipeline achieving 90.77% accuracy (0.92 precision, 0.89 recall).",
      tags: ["Python", "Machine Learning", "EDA & Visualization"],
      highlightMetric: "90.77% Accuracy",
      githubUrl: "https://github.com/Dev16-11/Airline_Customer_Satisfaction",
      liveUrl: "",
      problem:
        "Airlines collect dozens of flight-experience and service-rating attributes, making it difficult to identify which factors drive overall passenger satisfaction.",
      objectives: [
        "Explore passenger service ratings and demographic features to uncover satisfaction drivers.",
        "Build a reproducible classification pipeline with standardized multi-metric evaluation."
      ],
      contribution:
        "Performed exploratory data analysis, feature encoding, scaling, Decision Tree modeling, and visual reporting.",
      implementation:
        "Used pandas, NumPy, Matplotlib, Seaborn, LabelEncoder, StandardScaler, and DecisionTreeClassifier in Python.",
      architecture:
        "Raw Dataset → EDA & Null Checks → LabelEncoder & StandardScaler → Train/Test Split → Decision Tree → Precision/Recall/F1 Evaluation.",
      challenges:
        "Ensuring accuracy alone didn't mask class-level trade-offs across satisfied vs dissatisfied passengers.",
      solutions:
        "Built a reusable evaluation helper reporting precision (0.92), recall (0.89), accuracy (90.77%), and confusion matrix.",
      results:
        "Achieved 90.77% accuracy with 0.92 precision and 0.89 recall, packaged as both a Jupyter notebook and standalone Python script.",
      codeLabel: "Python · Evaluation Helper",
      codeSnippet: `from sklearn.metrics import accuracy_score, precision_score, recall_score, classification_report

def evaluate_classifier(y_test, y_pred):
    print("Precision:", precision_score(y_test, y_pred))   # 0.92
    print("Recall:   ", recall_score(y_test, y_pred))      # 0.89
    print("Accuracy: ", accuracy_score(y_test, y_pred))    # 90.77%
    print(classification_report(y_test, y_pred))`
    },
    {
      id: "loan-credit-risk",
      title: "Loan Application Credit Risk Prediction",
      badge: "ETL & Classification",
      subtitle: "KNN classification model on demographic and financial data (64.04% accuracy) with data cleaning & EDA.",
      tags: ["Python", "Data Quality", "EDA & Visualization"],
      highlightMetric: "64.04% Accuracy · KNN",
      githubUrl: "https://github.com/Dev16-11/Loan_Application_Prediction",
      liveUrl: "",
      problem:
        "Lending teams need structured, auditable signals from demographic and financial applicant records to support credit risk decisions.",
      objectives: [
        "Clean and transform raw applicant records through an ETL and EDA workflow.",
        "Train and evaluate a K-Nearest Neighbors (KNN) classifier for credit risk."
      ],
      contribution:
        "Executed data cleaning, ETL, exploratory data analysis, and KNN classification modeling.",
      implementation:
        "Built in Python using pandas, NumPy, Matplotlib, Seaborn, and Scikit-learn's KNeighborsClassifier.",
      architecture:
        "Applicant Data → Data Cleaning & ETL → Exploratory Data Analysis → Feature Scaling → KNN Classifier → Accuracy Evaluation.",
      challenges:
        "Handling mixed demographic/financial feature scales and missing values before distance-based KNN modeling.",
      solutions:
        "Applied systematic preprocessing, categorical encoding, and feature scaling prior to model fitting.",
      results:
        "Delivered a 64.04% accuracy KNN baseline supporting credit risk evaluation, published openly on GitHub.",
      codeLabel: "Python · KNN Pipeline",
      codeSnippet: `from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score

knn = KNeighborsClassifier(n_neighbors=5)
knn.fit(X_train, y_train)
y_pred = knn.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))  # 64.04%`
    },
    {
      id: "hotel-cancellation",
      title: "Hotel Cancellation Prediction & Analysis",
      badge: "Random Forest",
      subtitle: "51-cell Random Forest & booking-behavior analysis to anticipate reservation cancellations.",
      tags: ["Python", "Machine Learning", "EDA & Visualization"],
      highlightMetric: "51-cell Notebook",
      githubUrl: "https://github.com/Dev16-11/Hotel_Cancellation_Prediction_Analysis",
      liveUrl: "",
      problem:
        "Unexpected hotel reservation cancellations disrupt occupancy planning and revenue forecasting.",
      objectives: [
        "Analyze booking attributes to uncover cancellation patterns.",
        "Train a Random Forest classifier with full classification diagnostics."
      ],
      contribution:
        "Cleaned booking records, visualized trends, and implemented Random Forest training and evaluation.",
      implementation:
        "Developed a 51-cell Jupyter notebook using pandas, NumPy, Matplotlib, LabelEncoder, and RandomForestClassifier.",
      architecture:
        "Booking Records → Categorical Encoding → Train/Test Split → Random Forest → Confusion Matrix & Classification Report.",
      challenges:
        "Balancing false positives and false negatives when predicting whether a booking will cancel.",
      solutions:
        "Inspected confusion matrix, precision, recall, and classification report together.",
      results:
        "Published a complete 51-cell reproducible analysis and classification workflow on GitHub.",
      codeLabel: "Python · Random Forest Setup",
      codeSnippet: `from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)`
    },
    {
      id: "home-price-analysis",
      title: "Home Price Prediction & Data Cleaning Study",
      badge: "Regression & QA",
      subtitle: "Preprocessing noisy real-estate records and benchmarking Ridge, Lasso, and ElasticNet.",
      tags: ["Python", "Data Quality", "Machine Learning"],
      highlightMetric: "Ridge · Lasso · ElasticNet",
      githubUrl: "https://github.com/Dev16-11/Home-Price-Prediction-Analysis-Project",
      liveUrl: "",
      problem:
        "Real-estate datasets often contain irregularities and noise that distort regression predictions.",
      objectives: [
        "Preprocess noisy housing attributes (address, rooms, type, price, seller) before modeling.",
        "Compare regularized regression models using multiple error metrics."
      ],
      contribution:
        "Audited dataset irregularities, built EDA visuals, and benchmarked Ridge, Lasso, and ElasticNet.",
      implementation:
        "51-cell Python notebook using pandas, NumPy, Seaborn, Ridge, Lasso, ElasticNet, R², MAE, MSE, and RMSE.",
      architecture:
        "Noisy Housing Data → Data Quality & Cleaning → EDA → Ridge / Lasso / ElasticNet → R², MAE & RMSE Benchmark.",
      challenges:
        "Preventing outliers and noisy entries from skewing linear model coefficients.",
      solutions:
        "Prioritized data preprocessing first and cross-checked R², MAE, MSE, and RMSE.",
      results:
        "Delivered a clean 51-cell regression benchmark with documented preprocessing steps.",
      codeLabel: "Python · Regularized Regression",
      codeSnippet: `from sklearn.linear_model import Ridge, Lasso, ElasticNet
from sklearn.metrics import r2_score, mean_absolute_error, root_mean_squared_error

for name, reg in [("Ridge", Ridge()), ("Lasso", Lasso()), ("ElasticNet", ElasticNet())]:
    reg.fit(X_train, y_train)
    preds = reg.predict(X_test)`
    }
  ],

  experience: [
    {
      period: "June 2026 – Present",
      role: "Quality Assurance (QA) – RAG Development",
      organization: "Store Transform · Ahmedabad, Gujarat",
      type: "Current Role",
      summary:
        "Designing and developing the pipeline and system architecture of a Hybrid RAG system combining BM25 keyword search and dense vector search (Qdrant), served with Uvicorn and Gunicorn.",
      highlights: [
        "Design and execute test cases to verify application functionality and data accuracy.",
        "Log, track, and retest defects closely with developers."
      ]
    },
    {
      period: "August 2024 – March 2025",
      role: "Data Science Intern",
      organization: "Fingertips · Ahmedabad, Gujarat",
      type: "Analytics & ML",
      summary:
        "Built predictive ML models, Python & SQL data pipelines, A/B tests, and interactive Power BI / Tableau dashboards for business stakeholders.",
      highlights: [
        "Built and evaluated Random Forest, Decision Tree, KNN, and Linear Regression models in Python.",
        "Developed Python and SQL data pipelines for preprocessing, feature engineering, and model evaluation.",
        "Ran A/B testing and hypothesis testing to validate metrics and model outputs.",
        "Built interactive Power BI and Tableau dashboards with KPI-driven reports."
      ]
    },
    {
      period: "January 2024 – April 2024",
      role: "Quality Assurance Intern",
      organization: "Testscenario · Ahmedabad, Gujarat",
      type: "QA Foundation",
      summary:
        "Designed and executed test cases and tracked defects in Jira within Agile sprints, collaborating with cross-functional teams to resolve issues.",
      highlights: [
        "Created structured test cases and verified fixes across Agile sprint cycles."
      ]
    }
  ],

  certifications: [
    {
      title: "Certified in Data Science (60+ hours)",
      issuer: "JAIN University & Fingertips · Machine Learning, Data Analysis, ETL",
      year: "2025"
    },
    {
      title: "Data Science Internship Certificate",
      issuer: "Techmicra IT Solutions · Python, Data Preprocessing, API Integration",
      year: "2023"
    },
    {
      title: "Android Development Internship Certificate",
      issuer: "Maxgen Technologies",
      year: "2022"
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech), Information Technology",
      school: "Indus University, Ahmedabad",
      period: "2024",
      note: "CGPA: 9.40"
    },
    {
      degree: "Higher Secondary Education (11th & 12th, PCM)",
      school: "VIP International School, GSEB",
      period: "2020",
      note: "Physics, Chemistry, Mathematics"
    },
    {
      degree: "Secondary Education",
      school: "St. Mary's School, GSEB",
      period: "2018",
      note: ""
    }
  ],

  decisionLog: [
    {
      project: "Airline Customer Satisfaction Prediction",
      decision: "Evaluate Precision (0.92), Recall (0.89), and Confusion Matrix alongside Accuracy (90.77%)",
      reasoning:
        "Headline accuracy alone can hide false positives or false negatives on imbalanced classes. Wrapping all metrics into a reusable evaluation helper ensures every model run is audited consistently."
    },
    {
      project: "Home Price Prediction & Data Cleaning Study",
      decision: "Audit & preprocess noisy real-estate records before benchmarking Ridge, Lasso, and ElasticNet",
      reasoning:
        "Irregularities and outliers in raw housing listings distort linear coefficients. Cleaning first and cross-checking R², MAE, MSE, and RMSE prevents a single metric from hiding large prediction errors."
    },
    {
      project: "Hybrid RAG System (Store Transform)",
      decision: "Combine BM25 keyword search with Qdrant dense vector search, served via Uvicorn & Gunicorn",
      reasoning:
        "Pure semantic search can miss exact product codes or keywords, while pure keyword search misses intent. Hybrid retrieval balances exact match precision with semantic recall, backed by QA test cases for data accuracy."
    }
  ],

  journalEntries: [
    {
      title: "Why QA Rigor Makes Data Pipelines More Reliable (Placeholder)",
      date: "Editable Date",
      readTime: "4 min read",
      summary:
        "Notes on applying test-case thinking — null checks, schema validation, and edge-case auditing — before building dashboards or training ML models."
    },
    {
      title: "Evaluating Classification Models Beyond Accuracy (Placeholder)",
      date: "Editable Date",
      readTime: "5 min read",
      summary:
        "Lessons from Airline Satisfaction and Loan Credit Risk projects on reading precision, recall, F1, and confusion matrices together."
    },
    {
      title: "Hybrid Search Architecture: BM25 + Qdrant Vector DB (Placeholder)",
      date: "Editable Date",
      readTime: "6 min read",
      summary:
        "Reflections on designing retrieval pipelines and verifying response accuracy in RAG applications."
    }
  ]
};
