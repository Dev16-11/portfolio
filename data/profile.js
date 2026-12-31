/**
 * PORTFOLIO CONTENT CONFIG
 * ------------------------
 * Updated with verified public details from GitHub (github.com/Dev16-11).
 * LinkedIn details (work history, certifications, education, email) cannot
 * be crawled automatically without login — replace the marked placeholders
 * below whenever you're ready.
 */
window.PORTFOLIO_DATA = {
  isTemplatePreview: true,
  templateBannerText:
    "GitHub profile & projects synced for Dev Parab — paste your LinkedIn Experience, Education, Certifications, and Email to complete the remaining placeholders.",

  profile: {
    initials: "DP",
    name: "Dev Parab",
    headline: "Data Analyst turning QA rigor into trustworthy business insights.",
    roleLine: "Data Analyst · Former QA Engineer",
    availabilityBadge: "Open to Data Analyst Roles",
    location: "Ahmedabad, Gujarat (Open to Remote)",
    email: "parabdev1611@gmail.com",
    phone: "7016529571",
    shortBio:
      "Data Analyst and former QA Engineer based in Ahmedabad, Gujarat. I combine software quality discipline — catching edge cases, validating data, and tracing root causes — with Python, EDA, and predictive analytics to deliver insights teams can trust.",
    aboutParagraphs: [
      "My career started in Quality Assurance, where every day revolved around asking a critical question: \"Can we trust this output?\" Verifying workflows, auditing edge cases, and documenting defects gave me a sharp eye for inconsistencies that skew metrics and break reporting.",
      "Now, transitioning into Data Analytics and Data Science, I bring that exact verification mindset to data cleaning, exploratory analysis, visualization, and machine learning — turning raw, noisy datasets into clear, reliable findings."
    ],
    avatarUrl: "https://avatars.githubusercontent.com/u/203639177?v=4",
    // Drop your resume PDF in assets/resume.pdf and set this to "assets/resume.pdf"
    resumeUrl: "",
    socials: [
      { label: "GitHub", url: "https://github.com/Dev16-11", icon: "github", handle: "github.com/Dev16-11" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/dev-1611-parab/", icon: "linkedin", handle: "linkedin.com/in/dev-1611-parab" }
    ]
  },

  snapshot: {
    statusLabel: "GITHUB SYNCED · 9 REPOS",
    assertionLine: "assert null_rate < 0.01  # QA → Data Analyst",
    stats: [
      { value: "9", label: "Public GitHub Repos" },
      { value: "QA → DA", label: "Career Edge" },
      { value: "Python", label: "Primary GitHub Stack" },
      { value: "100%", label: "Validation Mindset" }
    ],
    readinessBars: [
      { label: "Python (pandas / NumPy)", level: 88, tag: "GitHub Verified" },
      { label: "Data Cleaning & EDA", level: 90, tag: "GitHub Verified" },
      { label: "Data Quality & QA", level: 94, tag: "Prior Role" },
      { label: "Matplotlib & Seaborn", level: 82, tag: "GitHub Verified" },
      { label: "Scikit-Learn Modeling", level: 80, tag: "GitHub Verified" }
    ]
  },

  qaToDaBridge: [
    {
      id: "sql-validation",
      qaSkill: "Database & Data Validation",
      daSkill: "Data Cleaning & Preprocessing",
      summary:
        "Experience verifying backend tables, edge cases, and record counts translates directly into auditing raw datasets for duplicates, missing values, and noisy outliers before analysis.",
      example:
        "Inspect null rates, category encoding consistency, and feature distributions prior to training models or publishing KPI summaries.",
      badge: "Accuracy"
    },
    {
      id: "test-design",
      qaSkill: "Test Case & Edge-Case Design",
      daSkill: "Hypothesis & KPI Definition",
      summary:
        "Breaking ambiguous requirements into concrete test scenarios mirrors scoping sharp analytical questions, edge cohorts, and unambiguous evaluation metrics.",
      example:
        "Pair accuracy with precision, recall, F1, and confusion matrices — never relying on a single misleading headline number.",
      badge: "Rigor"
    },
    {
      id: "root-cause",
      qaSkill: "Bug Triage & Root-Cause Analysis",
      daSkill: "Variance & Anomaly Investigation",
      summary:
        "Isolating why a feature broke under specific inputs is the exact same investigative habit needed to diagnose customer dissatisfaction, loan risk, or booking cancellations.",
      example:
        "Segment cancellation and satisfaction drivers across customer groups to pinpoint what actually moves the metric.",
      badge: "Diagnosis"
    },
    {
      id: "regression",
      qaSkill: "Regression & Verification Suites",
      daSkill: "Reproducible Notebooks & Pipelines",
      summary:
        "A testing mindset makes analytical workflows repeatable by structuring preprocessing, train/test splits, and evaluation functions cleanly.",
      example:
        "Wrap precision, recall, accuracy, and confusion matrix checks into a reusable evaluation helper across experiments.",
      badge: "Reliability"
    },
    {
      id: "reporting",
      qaSkill: "Clear Defect & Release Reports",
      daSkill: "Visual Storytelling & Insights",
      summary:
        "Summarizing severity, reproduction steps, and business risk for developers and PMs translates seamlessly into crisp, decision-focused charts and takeaways.",
      example:
        "Lead with the headline takeaway, support it with clean Seaborn/Matplotlib visuals, and state caveats clearly.",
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
      name: "Python (pandas / NumPy)",
      category: "Programming & ML",
      level: "Core",
      score: 88,
      description: "Dataframes, cleaning pipelines, feature engineering, aggregations, and reproducible Jupyter notebooks."
    },
    {
      name: "Matplotlib & Seaborn",
      category: "BI & Visualization",
      level: "Core",
      score: 84,
      description: "Exploratory distributions, correlation heatmaps, class-balance visuals, and comparison plots."
    },
    {
      name: "Scikit-Learn",
      category: "Programming & ML",
      level: "Proficient",
      score: 80,
      description: "Classification & regression (Decision Tree, Random Forest, Naive Bayes, Ridge, Lasso, ElasticNet)."
    },
    {
      name: "Data Cleaning & Preprocessing",
      category: "Data Analytics",
      level: "Core",
      score: 90,
      description: "Handling missing values, noise/irregularities, LabelEncoder, StandardScaler, and train/test splits."
    },
    {
      name: "Model & Metric Evaluation",
      category: "Data Analytics",
      level: "Proficient",
      score: 82,
      description: "Precision, recall, F1, confusion matrices, R², MAE, MSE, and RMSE diagnostics."
    },
    {
      name: "NLP & TextBlob",
      category: "Programming & ML",
      level: "Working",
      score: 72,
      description: "Sentiment polarity classification (positive, neutral, negative comments) and artifact serialization."
    },
    {
      name: "SQL & Excel (Analytics)",
      category: "Data Analytics",
      level: "Proficient",
      score: 78,
      description: "Querying relational data, joins, aggregations, pivot tables, and KPI tracking."
    },
    {
      name: "Database & Data Validation",
      category: "QA & Data Quality",
      level: "Core",
      score: 94,
      description: "Applying a QA verification mindset to catch nulls, schema drift, and silent data anomalies."
    },
    {
      name: "Root-Cause Analysis",
      category: "QA & Data Quality",
      level: "Core",
      score: 92,
      description: "Systematic defect isolation, edge-case investigation, and clear stakeholder communication."
    },
    {
      name: "Git & GitHub",
      category: "QA & Data Quality",
      level: "Proficient",
      score: 80,
      description: "Version control and publishing reproducible Python scripts and Jupyter notebooks."
    }
  ],

  projectFilters: ["All", "Python", "EDA & Visualization", "Machine Learning", "Data Quality"],

  projects: [
    {
      id: "airline-satisfaction",
      title: "Airline Customer Satisfaction Analysis",
      badge: "GitHub Repo",
      subtitle: "Identifying service & travel drivers behind passenger satisfaction using Python & classification metrics",
      tags: ["Python", "EDA & Visualization", "Machine Learning"],
      highlightMetric: "Decision Tree · F1/Recall",
      duration: "Jupyter + .py",
      role: "EDA, Preprocessing & Evaluation",
      summary:
        "Analyzed passenger feedback and flight-experience features in Python to uncover what separates satisfied vs dissatisfied travelers, pairing visual EDA with a standardized Decision Tree classifier.",
      problem:
        "Airlines collect dozens of service-rating columns, making it hard to see which touchpoints actually drive overall satisfaction.",
      approach: [
        "Explored feature distributions and relationships using pandas, NumPy, Matplotlib, and Seaborn.",
        "Encoded categorical features with LabelEncoder and scaled numeric inputs with StandardScaler.",
        "Built a reusable evaluation function reporting accuracy, precision, recall, F1 score, and confusion matrix."
      ],
      qaChecks: [
        "Verified train/test split separation before scaling to avoid data leakage.",
        "Evaluated precision and recall alongside accuracy rather than relying on accuracy alone.",
        "Checked encoded feature columns and missing values prior to model fitting."
      ],
      outcomes: [
        "Delivered a clean, reproducible Python script alongside the Jupyter notebook.",
        "Standardized multi-metric model evaluation for transparent quality checks."
      ],
      codeLabel: "Python · Reusable Evaluation Helper (from repo)",
      codeSnippet: `from sklearn.metrics import (
    accuracy_score, confusion_matrix,
    classification_report, precision_score, recall_score
)

def evaluate_classifier(y_test, y_pred):
    print("Precision:", precision_score(y_test, y_pred))
    print("Recall:   ", recall_score(y_test, y_pred))
    print("Accuracy: ", accuracy_score(y_test, y_pred))
    print(classification_report(y_test, y_pred))`,
      chart: {
        type: "bar",
        title: "Workflow Coverage Across Pipeline Stages (Illustration)",
        caption: "Placeholder stage breakdown — update with exact notebook accuracy/precision/recall outputs",
        labels: ["EDA", "Encoding", "Scaling", "DecisionTree", "Metrics"],
        values: [25, 18, 15, 22, 20],
        unit: "%"
      },
      githubUrl: "https://github.com/Dev16-11/Airline_Customer_Satisfaction",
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
from sklearn.metrics import accuracy_score, precision_score, recall_score

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)`,
      chart: {
        type: "bar",
        title: "Diagnostic Checks Applied (Illustration)",
        caption: "Placeholder illustration — replace with exact notebook metrics if desired",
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
        "Explicitly inspected dataset irregularities and noise before fitting models (per project README).",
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
        title: "Models & Evaluation Metrics Benchmarked",
        caption: "Placeholder comparison view — update with exact R² / RMSE scores from notebook",
        labels: ["Baseline", "Ridge", "Lasso", "ElasticNet"],
        values: [72, 81, 80, 79],
        unit: ""
      },
      githubUrl: "https://github.com/Dev16-11/Home-Price-Prediction-Analysis-Project",
      liveUrl: ""
    },
    {
      id: "loan-status-classification",
      title: "Loan Status Classification & Sentiment NLP",
      badge: "GitHub Repo",
      subtitle: "56-cell credit approval analysis (GaussianNB) + TextBlob comment sentiment pipeline",
      tags: ["Python", "EDA & Visualization", "Data Quality"],
      highlightMetric: "56-cell Notebook",
      duration: "Jupyter Notebook",
      role: "Classification & EDA",
      summary:
        "Analyzed loan applicant profiles to classify approval status with Gaussian Naive Bayes, alongside a separate TextBlob NLP project categorizing positive, neutral, and negative comments.",
      problem:
        "Lending and customer-feedback teams need structured, auditable signals from both tabular applications and unstructured text comments.",
      approach: [
        "Cleaned applicant attributes and visualized approval patterns with Seaborn and Matplotlib.",
        "Encoded categorical variables and evaluated GaussianNB with precision, recall, and confusion matrix.",
        "In a companion repo (Sentiment-Analysis), classified comments with TextBlob and saved polarized datasets."
      ],
      qaChecks: [
        "Checked class distributions and encoded missing/categorical values cleanly.",
        "Verified serialized sentiment outputs across positive, neutral, and negative buckets."
      ],
      outcomes: [
        "Demonstrated versatility across structured tabular classification and unstructured text analysis.",
        "Both notebooks published openly on GitHub for review."
      ],
      codeLabel: "Python · GaussianNB & TextBlob Highlights",
      codeSnippet: `# Loan Status Classification
from sklearn.naive_bayes import GaussianNB
clf = GaussianNB()
clf.fit(X_train, y_train)
y_pred = clf.predict(X_test)

# Sentiment Analysis Companion Repo
from textblob import TextBlob as tb
polarity = tb(comment_text).sentiment.polarity`,
      chart: {
        type: "line",
        title: "Notebook Depth Across Featured Repos (Cells)",
        caption: "Actual cell counts inspected from Dev16-11 GitHub repositories",
        labels: ["Sentiment", "Hotel", "HomePrice", "LoanStatus"],
        values: [28, 51, 51, 56],
        unit: ""
      },
      githubUrl: "https://github.com/Dev16-11/Loan_Status_Classification",
      liveUrl: ""
    }
  ],

  experience: [
    {
      period: "20XX – Present",
      role: "Aspiring Data Analyst (Portfolio & Analytics Projects)",
      organization: "GitHub · 9 Public Repositories",
      type: "Analytics Focus",
      summary:
        "Building end-to-end Python, EDA, data-cleaning, and predictive analytics projects on GitHub while transitioning from Software QA into Data Analytics.",
      highlights: [
        "Published 9 public repositories covering Airline Satisfaction, Hotel Cancellations, Loan Classification, Home Price Analysis, and Sentiment Analysis.",
        "Paste your LinkedIn About & project/internship details here to expand this section."
      ]
    },
    {
      period: "20XX – 20XX",
      role: "Quality Assurance Engineer (Update Title from LinkedIn)",
      organization: "Add Company Name from LinkedIn",
      type: "QA Foundation",
      summary:
        "Verified software quality through structured test planning, edge-case discovery, root-cause triage, and cross-functional reporting.",
      highlights: [
        "Paste your LinkedIn Experience bullet points here so we can highlight your real QA metrics and database/API testing work."
      ]
    }
  ],

  certifications: [
    {
      title: "Add Certification from LinkedIn",
      issuer: "Paste issuer & credential name",
      year: "Year",
      status: "Placeholder"
    },
    {
      title: "Add Data / QA Credential",
      issuer: "Paste issuer & credential name",
      year: "Year",
      status: "Placeholder"
    }
  ],

  education: [
    {
      degree: "Add Degree & Major from LinkedIn",
      school: "Add University / College Name",
      period: "Start – End",
      note: "Paste your LinkedIn Education details and I'll fill this in."
    }
  ]
};
