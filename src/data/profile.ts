import { slugify } from '../utils/slugify';

/* ================= INTERFACES ================= */

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  summary: string;
  github: string;
  linkedin: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  type: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  location: string;
  description?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;
  technologies: string[];
  tags: string[];
  highlights: string[];
  links: {
    github?: string;
    live?: string;
  };
  color: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: string[];
}

/* ================= PROFILE ================= */

export const profile: Profile = {
  name: 'Pooja Pranavi',
  firstName: 'Pooja',
  lastName: 'Pranavi',
  role: 'Data Engineer',
  location: 'Chicago, IL',
  email: 'ppranavi712002@gmail.com',
  phone: '+1-872-221-4663',
  summary:
      'Data Engineer with over 2 years of experience designing and optimizing scalable database infrastructure for enterprise analytics and reporting. Proficient in SQL, Python, and BigQuery with strong expertise in ETL/ELT pipelines, data modeling, and production-grade analytics systems.',
  github: 'https://github.com/PoojaPranavi7/',
  linkedin: 'https://www.linkedin.com/in/ppranavi/',
};

export const certifications: Certification[] = [
  {
    id: 'cert-1',
    name: 'AWS Certified Data Engineer – Associate',
    issuer: 'Amazon Web Services',
    date: '2023',
  },
  {
    id: 'cert-2',
    name: 'Microsoft Certified: Azure Data Engineer Associate',
    issuer: 'Microsoft',
    date: '2023',
  },
  {
    id: 'cert-3',
    name: 'Oracle Analytics Cloud 2025 Professional',
    issuer: 'Oracle',
    date: '2025',
  },
];

/* ================= EXPERIENCE ================= */

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'Kom Info Solutions',
    role: 'Data Engineer',
    type: 'Full-time',
    startDate: 'Jan 2023',
    endDate: 'Dec 2023',
    location: 'Remote',
    description:
        'Built scalable batch and near-real-time ETL pipelines and lakehouse data models across Snowflake/BigQuery and Databricks.',
    highlights: [
      'Architected scalable ETL pipelines using Python, SQL, and Spark improving SLA compliance by 28%',
      'Engineered Medallion Lakehouse models (Bronze/Silver/Gold) using dbt and Delta Lake',
      'Orchestrated pipelines using Apache Airflow to automate scheduling and dependencies',
      'Optimized Snowflake and BigQuery performance reducing dashboard latency by 32%',
      'Implemented data quality validation frameworks using Python and SQL assertions',
      'Deployed containerized workloads with Docker and Kubernetes using CI/CD pipelines',
    ],
    technologies: [
      'Python',
      'SQL',
      'Apache Spark',
      'Snowflake',
      'Google BigQuery',
      'dbt',
      'Delta Lake',
      'Databricks',
      'Apache Airflow',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
    ],
  },
  {
    id: 'exp-2',
    company: 'Dreams Media Solutions',
    role: 'Data Engineer',
    type: 'Consultant',
    startDate: 'Apr 2022',
    endDate: 'Dec 2022',
    location: 'Remote',
    description:
        'Maintained ingestion and transformation pipelines using AWS Glue, Spark, and dbt.',
    highlights: [
      'Built ingestion pipelines using AWS Glue processing API and flat-file datasets',
      'Engineered reusable Spark + dbt transformations for reporting',
      'Optimized database query plans improving runtime by 25%',
      'Developed Airflow DAGs for automated scheduling',
      'Delivered BI dashboards using Tableau and Power BI',
    ],
    technologies: [
      'Python',
      'SQL',
      'AWS Glue',
      'Amazon S3',
      'Amazon Athena',
      'Apache Spark',
      'dbt',
      'Apache Airflow',
      'Linux',
      'Tableau',
      'Power BI',
    ],
  },
  {
    id: 'exp-3',
    company: 'Dreams Media Solutions',
    role: 'Analytics Engineer',
    type: 'Consultant',
    startDate: 'Jul 2021',
    endDate: 'Mar 2022',
    location: 'Remote',
    description:
        'Built SQL-driven analytics datasets and dashboards for marketing and engagement reporting, using Python/R for analysis and automation to reduce manual reporting effort.',
    highlights: [
      'Built SQL-driven analytical datasets and reporting marts supporting marketing and customer engagement analytics.',
      'Developed interactive Tableau and Excel dashboards to visualize customer behavior and campaign performance trends, reducing manual reporting workload by 25%.',
      'Implemented data transformation logic using Python and Jupyter notebooks to clean and standardize transactional datasets.',
      'Performed exploratory data analysis using R and SQL to identify revenue trends and anomaly patterns supporting campaign optimization.',
    ],
    technologies: ['SQL', 'Tableau', 'Excel', 'Python', 'Jupyter', 'R'],
  },
];

/* ================= PROJECTS ================= */

export const projects: Project[] = [
  {
    id: 'proj-1',
    slug: slugify('Subscription Churn Prediction & Analytics System'),
    title: 'Subscription Churn Prediction System',
    subtitle: 'End-to-End ML Analytics Platform',
    description:
        'Built an end-to-end churn prediction system using SQL feature engineering and ML pipelines.',
    overview:
        'Production-style churn platform including EDA, feature engineering, validation workflows, and ML model training.',
    technologies: [
      'Python',
      'SQL',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn',
      'PostgreSQL',
      'Git',
    ],
    tags: ['Machine Learning', 'Data Analytics', 'Data Science'],
    highlights: [
      'Designed SQL-based behavioral feature tables',
      'Performed in-depth EDA for churn drivers',
      'Built scikit-learn preprocessing pipelines',
      'Implemented train-validation workflows',
      'Trained baseline and advanced ML models',
    ],
    links: {
      github:
          'https://github.com/PoojaPranavi7/Subscription-Churn-Prediction-and-Analytics-System',
    },
    color: '#f59e0b',
  },
  {
    id: 'proj-2',
    slug: slugify('Airbnb Occupancy & Revenue Forecasting System'),
    title: 'Airbnb Occupancy & Revenue Forecasting System',
    subtitle: 'Forecasting + Analytics for Short-Term Rental Performance',
    description:
        'Built an analytics and forecasting system to predict Airbnb occupancy and revenue.',
    overview:
        'Fact-style modeling, weighted KPIs, growth metrics, and demand clustering with forecasting.',
    technologies: [
      'Python',
      'SQL',
      'Pandas',
      'Scikit-learn',
      'Prophet',
      'Power BI',
      'Star Schema Modeling',
    ],
    tags: ['Data Engineer', 'Machine Learning'],
    highlights: [
      'Designed daily revenue fact model',
      'Built forecasting pipeline with backtesting',
      'Created executive KPI dashboards',
      'Engineered demand clustering features',
      'Added validation checks for KPI integrity',
    ],
    links: {
      github:
          'https://github.com/PoojaPranavi7/Airbnb-Occupancy-and-Revenue-Forecasting-System',
    },
    color: '#3bf6da',
  },
  {
    id: 'proj-3',
    slug: slugify('AI-Powered Customer Lifecycle & Revenue Intelligence System'),
    title: 'AI-Powered Customer Lifecycle & Revenue Intelligence System',
    subtitle: 'End-to-End Analytics, ML & Revenue Intelligence Platform',
    description:
        'An enterprise-grade, end-to-end data and machine learning platform designed to transform raw customer, product, and transaction data into actionable lifecycle insights, churn predictions, and revenue intelligence dashboards.',
    overview:
        'A scalable, production-style analytics system engineered using modern data engineering, analytics engineering, and machine learning best practices. The platform ingests multi-source customer data, models it into analytics-ready layers, performs exploratory and predictive analysis, and delivers trusted KPIs and churn insights through dashboards. Designed with modular pipelines, orchestration, and ML workflows to mirror FAANG-level data platforms.',
    technologies: ['Python', 'SQL', 'PostgreSQL', 'Pandas', 'scikit-learn', 'Airflow', 'dbt', 'Docker',  'GitHub Actions', 'Power BI / Streamlit'],
    tags: ['Data Engineer', 'Data Analytics', 'Machine Learning'],
    highlights: [
      'Designed a full customer lifecycle data model (Bronze/Silver/Gold) supporting churn, retention, and revenue analytics',
      'Built automated data ingestion and transformation pipelines using SQL, Python, and dbt with production-grade modeling standards',
      'Performed deep exploratory data analysis (EDA) to uncover churn drivers, behavioral patterns, and revenue trends',
      'Engineered reusable feature pipelines for churn prediction using scikit-learn Pipelines and strict train/validation separation',
      'Implemented customer-level churn prediction models with interpretable features and business-aligned evaluation metrics',
      'Orchestrated end-to-end workflows using Airflow, including ingestion, transformations, EDA, and ML tasks',
      'Developed analytics-ready fact and dimension tables optimized for BI dashboards and executive reporting',
      'Delivered interactive dashboards showcasing churn risk, customer segments, lifecycle KPIs, and revenue performance',
      'Applied production-style practices including modular code structure, versioned artifacts, and reproducible experiments',
      'Containerized the platform using Docker and structured the repository for scalable, team-ready development',
    ],
    links: { github: 'https://github.com/PoojaPranavi7/AI-Powered-Customer-Lifecycle-and-Revenue-Intelligence-System' },
    color: '#72934f',
  },
];

export const education: Education[] = [
  {
    id: 'edu-1',
    institution: 'Illinois Institute of Technology',
    degree: 'Master of Science',
    field: 'Computer Science',
    startDate: 'Jan 2024',
    endDate: 'Dec 2025',
    location: 'Illinois, USA',
  },
  {
    id: 'edu-2',
    institution: 'Jawaharlal Nehru Technological University',
    degree: 'Bachelor of Technology',
    field: 'Computer Science',
    startDate: 'Aug 2019',
    endDate: 'May 2023',
    location: 'India',
  },
];

/* ================= SKILLS ================= */

export const skillCategories: SkillCategory[] = [
  {
    id: 'skills-1',
    title: 'Programming',
    icon: 'code',
    skills: ['SQL', 'Python', 'Java', 'Scala', 'R', 'Bash'],
  },
  {
    id: 'skills-2',
    title: 'Cloud & Warehousing',
    icon: 'layout',
    skills: ['AWS', 'Azure', 'GCP', 'Snowflake', 'Databricks', 'BigQuery'],
  },
  {
    id: 'skills-3',
    title: 'Databases',
    icon: 'database',
    skills: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Cassandra'],
  },
  {
    id: 'skills-4',
    title: 'Data Engineering & Big Data',
    icon: 'cloud',
    skills: ['Spark', 'Airflow', 'dbt', 'Kafka', 'Delta Lake', 'Hadoop'],
  },
  {
    id: 'skills-5',
    title: 'Analytics & BI',
    icon: 'tools',
    skills: ['Power BI', 'Tableau', 'Looker', 'Metabase'],
  },
  {
    id: 'skills-6',
    title: 'DevOps & Architecture',
    icon: 'server',
    skills: [
      'Docker',
      'Kubernetes',
      'CI/CD',
      'GitHub Actions',
      'Terraform',
      'Medallion Architecture',
      'Star Schema',
      'Data Governance',
      'Data Lineage',
    ],
  },
];
