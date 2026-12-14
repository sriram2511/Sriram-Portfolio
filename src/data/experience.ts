import type { ExperienceGroup } from "@/types/portfolio";

export const experienceGroups: ExperienceGroup[] = [
  {
    company: "INVIDI Technologies India Pvt. Ltd.",
    location: "Chennai, India",
    roles: [
      {
        id: "ai-ml-engineer",
        index: "01",
        role: "AI/ML Engineer",
        period: "August 2026 – Present",
        isCurrent: true,
        summary:
          "Engineering computer vision, visual representation, and managed vector-search pipelines on AWS.",
        responsibilities: [
          "Build a computer-vision pipeline using RF-DETR and YOLOv8 to detect TV screens, crop them, correct tilt and preprocess images for visual matching.",
          "Evaluate CLIP ViT-B/32 image embeddings and compare DINOv2 and DINOv3 representations for visual-similarity retrieval.",
          "Integrate Amazon OpenSearch and S3 Vectors for vector indexing and similarity search.",
          "Evaluate index configurations for retrieval quality and query latency.",
        ],
        technologies: [
          "RF-DETR",
          "YOLOv8",
          "CLIP ViT-B/32",
          "DINOv2",
          "DINOv3",
          "Amazon OpenSearch",
          "S3 Vectors",
          "AWS SageMaker",
          "Python",
        ],
      },
      {
        id: "data-scientist",
        index: "02",
        role: "Data Scientist",
        period: "May 2026 – July 2026",
        isCurrent: false,
        summary:
          "Built predictive advertising impression models, compared multi-stage modeling strategies, and analyzed production AWS infrastructure.",
        metrics: [
          {
            label: "Single-stage Tweedie regression",
            value: "R² = 0.6866",
          },
          {
            label: "Stage 1 classifier",
            value: "ROC-AUC = 0.932",
          },
        ],
        responsibilities: [
          "Built LightGBM models to predict advertising impressions from historical campaign and delivery data.",
          "Single-stage Tweedie regression achieved R² = 0.6866.",
          "Stage 1 classifier achieved ROC-AUC = 0.932.",
          "Compared single-stage and two-stage modeling strategies and categorical encoding choices.",
          "Conducted model diagnostics on feature impact and prediction behavior.",
          "Analyzed performance across SageMaker, Lambda, S3, API Gateway and DynamoDB.",
          "Worked with Terraform-managed infrastructure.",
        ],
        technologies: [
          "LightGBM",
          "Python",
          "AWS SageMaker",
          "AWS Lambda",
          "S3",
          "API Gateway",
          "DynamoDB",
          "Terraform",
        ],
      },
      {
        id: "associate-data-scientist",
        index: "03",
        role: "Associate Data Scientist",
        period: "November 2024 – April 2026",
        isCurrent: false,
        summary:
          "Developed serverless APIs, Redshift analytics pipelines, ETL integrations, and campaign reporting dashboards.",
        responsibilities: [
          "Developed and maintained AWS Lambda APIs and data-processing workflows.",
          "Wrote and optimized SQL queries on Amazon Redshift.",
          "Built Amazon QuickSight dashboards for campaign analytics.",
          "Supported ETL workflows and integrations using S3, API Gateway, DynamoDB and Lambda.",
        ],
        technologies: [
          "Python",
          "SQL",
          "AWS Lambda",
          "Amazon Redshift",
          "Amazon QuickSight",
          "S3",
          "API Gateway",
          "DynamoDB",
        ],
      },
    ],
  },
  {
    company: "SKILLVERI Training Solutions Pvt. Ltd.",
    roles: [
      {
        id: "data-analytics-intern",
        index: "04",
        role: "Data Analytics Intern",
        period: "January 2024 – April 2024",
        isCurrent: false,
        summary:
          "Delivered SQL and Python reporting workflows and contributed frontend features to a React.js web application.",
        responsibilities: [
          "Created SQL- and Python-based data visualization reports.",
          "Processed SQL dump files for extraction, transformation and reporting.",
          "Developed and updated a React.js website, adding UI components and small features.",
        ],
        technologies: ["Python", "SQL", "React.js", "Data Visualization"],
      },
    ],
  },
];
