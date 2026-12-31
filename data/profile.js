/**
 * PORTFOLIO CONTENT CONFIG
 * ------------------------
 * Synced with Dev Parab's GitHub (github.com/Dev16-11) and Resume.
 */
window.PORTFOLIO_DATA = {
  isTemplatePreview: false,
  templateBannerText: "",

  profile: {
    initials: "DP",
    name: "Dev Parab",
    headline: "Data Analyst turning QA rigor into trustworthy business insights.",
    roleLine: "Data Analyst · Former QA Engineer",
    availabilityBadge: "Open to Data Analyst Roles",
    location: "Ahmedabad, Gujarat, India (Open to Remote)",
    email: "parabdev1611@gmail.com",
    phone: "+91 7016529571",
    shortBio:
      "B.Tech IT graduate (9.40 CGPA) combining hands-on QA rigor, SQL & Python data pipelines, Power BI/Tableau dashboards, and ML/RAG engineering to turn raw data into reliable business decisions.",
    aboutParagraphs: [
      "My career spans Quality Assurance and Data Science — from testing workflows and tracking defects in Jira at Testscenario, to building Python/SQL pipelines, A/B tests, and Power BI/Tableau dashboards at Fingertips, to architecting and QA-testing a Hybrid RAG system at Store Transform.",
      "Applying for Data Analyst roles, I bring that combined engineering and verification mindset: cleaning noisy data, validating metrics with hypothesis testing, and delivering KPI dashboards and insights stakeholders can trust."
    ],
    avatarUrl: "https://avatars.githubusercontent.com/u/203639177?v=4",
    resumeUrl: "assets/resume.pdf",
    socials: [
      { label: "GitHub", url: "https://github.com/Dev16-11", icon: "github", handle: "github.com/Dev16-11" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/dev-1611-parab/", icon: "linkedin", handle: "linkedin.com/in/dev-1611-parab" }
    ]
  },

  snapshot: {
    statusLabel: "VERIFIED PROFILE · 9 REPOS",
    assertionLine: "assert null_rate < 0.01  # QA → Data Analyst",
    stats: [
      { value: "9.40", label: "B.Tech IT CGPA" },
      { value: "QA → DA", label: "Career Edge" },
      { value: "90.77%", label: "Airline ML Accuracy" },
      { value: "9", label: "Public GitHub Repos" }
    ],
    readinessBars: [
      { label: "SQL, MySQL & ETL Pipelines", level: 88, tag: "Core" },
      { label: "Python (pandas / NumPy / Sklearn)", level: 90, tag: "Core" },
      { label: "Power BI (DAX) & Tableau", level: 84, tag: "Proficient" },
      { label: "QA, Jira & Data Validation", level: 94, tag: "Edge" },
      { label: "A/B & Hypothesis Testing", level: 82, tag: "Proficient" }
    ]
  },

  qaToDaBridge: [
    {
      id: "sql-validation",
      qaSkill: "Test Cases & Data Accuracy QA",
      daSkill: "Data Cleaning & ETL Pipelines",
      summary:
        "Experience verifying application functionality and data accuracy translates directly into auditing raw datasets for duplicates, missing values, and noisy outliers before analysis.",
      example:
        "Built Python and SQL data pipelines at Fingertips for preprocessing, feature engineering, and model evaluation to improve reporting accuracy.",
      badge: "Accuracy"
    },
    {
      id: "test-design",
      qaSkill: "Test Case & Edge-Case Design",
      daSkill: "A/B & Hypothesis Testing",
      summary:
        "Breaking requirements into concrete test scenarios mirrors scoping sharp analytical hypotheses and unambiguous KPI definitions.",
      example:
        "Ran A/B testing and hypothesis testing to validate metrics and model outputs directly against stakeholder requirements.",
      badge: "Rigor"
    },
    {
      id: "root-cause",
      qaSkill: "Defect Triage in Jira",
      daSkill: "Variance & Anomaly Investigation",
      summary:
        "Isolating why a feature broke under specific inputs is the exact same investigative habit needed to diagnose customer dissatisfaction, loan risk, or booking cancellations.",
      example:
        "Evaluated precision (0.92), recall (0.89), and confusion matrices to pinpoint where classification predictions succeeded or missed.",
      badge: "Diagnosis"
    },
    {
      id: "regression",
      qaSkill: "System & Pipeline Verification",
      daSkill: "Reproducible Notebooks & RAG",
      summary:
        "A testing mindset makes analytical and AI workflows repeatable by structuring preprocessing, train/test splits, and evaluation functions cleanly.",
      example:
        "Designing Hybrid RAG (BM25 + Qdrant dense vector search) at Store Transform alongside structured test cases for data accuracy.",
      badge: "Reliability"
    },
    {
      id: "reporting",
      qaSkill: "Cross-Functional QA Reporting",
      daSkill: "Power BI & Tableau Storytelling",
      summary:
        "Communicating defect severity and reproduction steps to developers translates seamlessly into crisp, KPI-driven executive dashboards.",
      example:
        "Built interactive Power BI (DAX, Power Query) and Tableau dashboards for business stakeholders.",
      badge: "Clarity"
    }
  ],

  skillCategories: [
    "All",
    "Data Analytics",
    "BI & Visualization",
    "Programming & ML",
    "QA & Data Quality"
  ],

  skills: [
    {
      name: "SQL & MySQL",
      category: "Data Analytics",
      level: "Core",
      score: 88,
      description: "Data pipelines, ETL, joins, aggregations, DBeaver, and reporting accuracy checks."
    },
    {
      name: "Power BI (DAX & Power Query)",
      category: "BI & Visualization",
      level: "Core",
      score: 86,
      description: "Data modeling, DAX measures, Power Query transformations, and KPI-driven stakeholder dashboards."
    },
    {
      name: "Tableau & Excel",
      category: "BI & Visualization",
      level: "Proficient",
      score: 82,
      description: "Interactive KPI dashboards, exploratory data analysis (EDA), and spreadsheet reporting."
    },
    {
      name: "Python (pandas / NumPy / Sklearn)",
      category: "Programming & ML",
      level: "Core",
      score: 90,
      description: "End-to-end preprocessing, feature engineering, Random Forest, Decision Tree, KNN, and regression."
    },
    {
      name: "A/B & Hypothesis Testing",
      category: "Data Analytics",
      level: "Proficient",
      score: 82,
      description: "Validating metrics, model outputs, precision, recall, F1, R², MAE, and RMSE."
    },
    {
      name: "Hybrid RAG & Vector Search",
      category: "Programming & ML",
      level: "Proficient",
      score: 80,
      description: "BM25 keyword + dense vector search with Qdrant, embeddings, Uvicorn, and Gunicorn."
    },
    {
      name: "Data Cleaning & ETL",
      category: "Data Analytics",
      level: "Core",
      score: 90,
      description: "Handling irregularities, missing values, LabelEncoder, StandardScaler, and API integration."
    },
    {
      name: "QA Testing & Jira",
      category: "QA & Data Quality",
      level: "Core",
      score: 94,
      description: "Test case design, data accuracy verification, defect logging/retesting, and Agile sprints."
    },
    {
      name: "Git, GitHub & Jupyter",
      category: "QA & Data Quality",
      level: "Proficient",
      score: 84,
      description: "Version control, reproducible notebooks, VS Code, and collaborative workflows."
    }
  ],

  projectFilters: ["All", "Python", "EDA & Visualization", "Machine Learning", "Data Quality"],

  projects: [
    {
      id: "airline-satisfaction",
      title: "Airline Customer Satisfaction Prediction",
      badge: "GitHub Repo",
      subtitle: "End-to-end Decision Tree pipeline achieving 90.77% accuracy (0.92 precision, 0.89 recall)",
      tags: ["Python", "EDA & Visualization", "Machine Learning"],
      highlightMetric: "90.77% Accuracy",
      duration: "Jupyter + .py",
      role: "EDA, Preprocessing & Evaluation",
      summary:
        "Built an end-to-end Machine Learning classification pipeline on flight experience, service ratings, and demographic data — achieving 90.77% accuracy (precision 0.92, recall 0.89) with visual insights for stakeholders.",
      problem:
        "Airlines collect dozens of service-rating columns, making it hard to see which touchpoints actually drive overall satisfaction.",
      approach: [
        "Explored feature distributions and relationships using pandas, NumPy, Matplotlib, and Seaborn.",
        "Encoded categorical features with LabelEncoder and scaled numeric inputs with StandardScaler.",
        "Trained a Decision Tree classifier and delivered clear visual insights for stakeholders."
      ],
      qaChecks: [
        "Verified train/test split separation before scaling to avoid data leakage.",
        "Evaluated precision (0.92) and recall (0.89) alongside accuracy (90.77%).",
        "Checked encoded feature columns and missing values prior to model fitting."
      ],
      outcomes: [
        "Achieved 90.77% accuracy, 0.92 precision, and 0.89 recall.",
        "Delivered a clean, reproducible Python script alongside the Jupyter notebook."
      ],
      codeLabel: "Python · Reusable Evaluation Helper (from repo)",
      codeSnippet: `from sklearn.metrics import (
    accuracy_score, confusion_matrix,
    classification_report, precision_score, recall_score
)

def evaluate_classifier(y_test, y_pred):
    print("Precision:", precision_score(y_test, y_pred))   # 0.92
    print("Recall:   ", recall_score(y_test, y_pred))      # 0.89
    print("Accuracy: ", accuracy_score(y_test, y_pred))    # 90.77%
    print(classification_report(y_test, y_pred))`,
      chart: {
        type: "bar",
        title: "Verified Model Metrics (%)",
        caption: "Metrics reported on resume for Airline Customer Satisfaction Prediction",
        labels: ["Accuracy", "Precision", "Recall"],
        values: [90.77, 92, 89],
        unit: "%"
      },
      githubUrl: "https://github.com/Dev16-11/Airline_Customer_Satisfaction",
      liveUrl: ""
    },
    {
      id: "loan-credit-risk",
      title: "Loan Application Credit Risk Prediction",
      badge: "GitHub Repo",
      subtitle: "KNN classification, data cleaning, ETL & EDA on demographic and financial data (64.04% accuracy)",
      tags: ["Python", "EDA & Visualization", "Data Quality"],
      highlightMetric: "64.04% Accuracy · KNN",
      duration: "Jupyter Notebook",
      role: "ETL, EDA & Modeling",
      summary:
        "Built a KNN classification model on demographic and financial data to support credit risk decisions (64.04% accuracy), backed by data cleaning, ETL, and exploratory data analysis.",
      problem:
        "Lending teams need structured, auditable signals from demographic and financial applicant records before approving credit.",
      approach: [
        "Performed data cleaning, ETL, and exploratory data analysis (EDA) using pandas, Matplotlib, and Seaborn.",
        "Encoded categorical applicant attributes and standardized features.",
        "Trained and evaluated a KNN classification model for credit risk decisions."
      ],
      qaChecks: [
        "Checked class distributions and handled missing/categorical values cleanly.",
        "Validated feature scaling and train/test split integrity."
      ],
      outcomes: [
        "Achieved 64.04% accuracy with KNN on demographic & financial data.",
        "Published reproducible notebooks on GitHub (Loan Application & Loan Status Classification)."
      ],
      codeLabel: "Python · KNN & Classification Pipeline",
      codeSnippet: `from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, classification_report

knn = KNeighborsClassifier(n_neighbors=5)
knn.fit(X_train, y_train)
y_pred = knn.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))`,
      chart: {
        type: "line",
        title: "Notebook Depth Across Featured Repos (Cells)",
        caption: "Actual cell counts inspected from Dev16-11 GitHub repositories",
        labels: ["Sentiment", "Hotel", "HomePrice", "LoanStatus"],
        values: [28, 51, 51, 56],
        unit: ""
      },
      githubUrl: "https://github.com/Dev16-11/Loan_Application_Prediction",
      liveUrl: ""
    },
    {
      id: "hotel-cancellation",
      title: "Hotel Cancellation Prediction & Analysis",
      badge: "GitHub Repo",
      subtitle: "51-cell Random Forest & booking-behavior analysis to anticipate reservation cancellations",
      tags: ["Python", "EDA & Visualization", "Machine Learning"],
      highlightMetric: "51-cell Notebook",
      duration: "Jupyter Notebook",
      role: "Data Analysis & Modeling",
      summary:
        "Investigated hotel reservation records to understand booking patterns and predict cancellation risk using a Random Forest classifier and full classification diagnostics.",
      problem:
        "Unexpected reservation cancellations hurt occupancy planning and revenue forecasting.",
      approach: [
        "Cleaned booking attributes and transformed categorical fields with LabelEncoder.",
        "Visualized booking trends and cancellation patterns in Matplotlib.",
        "Trained a RandomForestClassifier and inspected confusion matrix, precision, recall, and accuracy."
      ],
      qaChecks: [
        "Validated categorical encodings and split integrity across train and test sets.",
        "Reviewed confusion matrix false positives/negatives to balance operational trade-offs."
      ],
      outcomes: [
        "Packaged end-to-end EDA, preprocessing, and Random Forest evaluation in a 51-cell notebook.",
        "Demonstrated structured classification reporting ready for stakeholder review."
      ],
      codeLabel: "Python · Random Forest Pipeline Setup",
      codeSnippet: `from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)`,
      chart: {
        type: "bar",
        title: "Diagnostic Checks Applied (Illustration)",
        caption: "Classification diagnostics implemented in notebook",
        labels: ["Accuracy", "Precision", "Recall", "ConfMatrix", "ClassReport"],
        values: [90, 88, 86, 95, 92],
        unit: ""
      },
      githubUrl: "https://github.com/Dev16-11/Hotel_Cancellation_Prediction_Analysis",
      liveUrl: ""
    },
    {
      id: "home-price-analysis",
      title: "Home Price Prediction & Data Cleaning Study",
      badge: "GitHub Repo",
      subtitle: "Preprocessing noisy real-estate records and comparing Ridge, Lasso, and ElasticNet regression",
      tags: ["Python", "Data Quality", "Machine Learning"],
      highlightMetric: "Ridge · Lasso · ElasticNet",
      duration: "51-cell Notebook",
      role: "Data Quality & Regression",
      summary:
        "Tackled real-estate listings containing noise and irregularities — cleaning features first before benchmarking regularized regression models (Ridge, Lasso, ElasticNet).",
      problem:
        "Property price datasets often contain missing values, irregular entries, and noisy outliers that distort linear predictions.",
      approach: [
        "Audited and preprocessed raw housing columns (address, rooms, type, price, seller) for irregularities.",
        "Explored price relationships using pandas, NumPy, Matplotlib, and Seaborn.",
        "Compared Ridge, Lasso, and ElasticNet models using R², MAE, MSE, and RMSE."
      ],
      qaChecks: [
        "Explicitly inspected dataset irregularities and noise before fitting models.",
        "Cross-checked multiple error metrics (R², MAE, RMSE) so outliers couldn't hide behind a single score."
      ],
      outcomes: [
        "Built a clean 51-cell regression benchmark comparing three regularization techniques.",
        "Documented preprocessing importance directly in the repository README."
      ],
      codeLabel: "Python · Multi-Metric Regression Check",
      codeSnippet: `from sklearn.linear_model import Ridge, Lasso, ElasticNet
from sklearn.metrics import r2_score, mean_absolute_error, root_mean_squared_error

for name, reg in [("Ridge", Ridge()), ("Lasso", Lasso()), ("ElasticNet", ElasticNet())]:
    reg.fit(X_train, y_train)
    preds = reg.predict(X_test)
    print(name, "R2:", round(r2_score(y_test, preds), 3),
          "MAE:", round(mean_absolute_error(y_test, preds), 2),
          "RMSE:", round(root_mean_squared_error(y_test, preds), 2))`,
      chart: {
        type: "bar",
        title: "Models Benchmarked (Illustration)",
        caption: "Regularized regression comparison in notebook",
        labels: ["Baseline", "Ridge", "Lasso", "ElasticNet"],
        values: [72, 81, 80, 79],
        unit: ""
      },
      githubUrl: "https://github.com/Dev16-11/Home-Price-Prediction-Analysis-Project",
      liveUrl: ""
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
        "Ran A/B testing and hypothesis testing to validate metrics and model outputs; gathered requirements from stakeholders.",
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
      year: "2025",
      status: "Verified"
    },
    {
      title: "Data Science Internship Certificate",
      issuer: "Techmicra IT Solutions · Python, Data Preprocessing, API Integration",
      year: "2023",
      status: "Verified"
    },
    {
      title: "Android Development Internship Certificate",
      issuer: "Maxgen Technologies",
      year: "2022",
      status: "Verified"
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech), Information Technology",
      school: "Indus University, Gujarat",
      period: "2024",
      note: "CGPA: 9.40"
    },
    {
      degree: "Higher Secondary Education (Science)",
      school: "VIP International School, GSEB",
      period: "2020",
      note: ""
    },
    {
      degree: "Secondary Education",
      school: "St. Mary's School, GSEB",
      period: "2018",
      note: ""
    }
  ]
};
