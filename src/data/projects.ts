import type { ProjectItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    slug: "visual-search-retrieval-system",
    index: "PROJECT 01",
    title: "Visual Search & Retrieval System",
    subtitle: "Computer Vision-Based Video Identification",
    category: "Computer Vision · Vector Retrieval · AWS",
    status: "featured",
    shortDescription:
      "An image-search and visual-similarity retrieval system designed to identify video content from television image captures using deep learning, image embeddings and vector search.",
    tags: [
      "YOLOv8",
      "RF-DETR",
      "CLIP ViT-B/32",
      "DINOv2",
      "DINOv3",
      "Amazon OpenSearch Service",
      "Amazon S3 Vectors",
      "AWS SageMaker",
      "AWS Lambda",
    ],
    hasCaseStudyPage: true,
    confidentialityNote:
      "Professional engineering summary only. Internal project identifiers, proprietary architecture diagrams, company endpoints, internal datasets, and unpublished performance metrics are intentionally omitted.",
    summaryDetails: {
      problem:
        "Television image captures introduce perspective skew, screen tilt, indoor background clutter, glare, and capture artifacts that make pixel-level comparison unreliable for identifying underlying video content.",
      approach: [
        "TV screen detection using YOLOv8 and RF-DETR, followed by image cropping, tilt correction, and image preprocessing.",
        "Visual representation learning and image embedding generation using CLIP ViT-B/32, alongside comparative evaluation with DINOv2 and DINOv3.",
        "Vector similarity search and similarity retrieval using Amazon OpenSearch Service and Amazon S3 Vectors, supported by AWS SageMaker and AWS Lambda.",
      ],
      engineeringDecisions: [
        "Isolate, crop, and tilt-correct the television screen region prior to embedding so surrounding room clutter does not distort visual similarity matching.",
        "Decouple offline reference visual indexing from query-time image retrieval for modular scaling and consistent representation evaluation.",
        "Benchmark CLIP ViT-B/32, DINOv2, and DINOv3 representations alongside Amazon OpenSearch Service and Amazon S3 Vectors index configurations for retrieval-quality evaluation.",
      ],
      results: [
        "Contributed end-to-end computer vision preprocessing, visual embedding evaluation, and managed vector similarity retrieval workflows on AWS.",
      ],
      technologies: [
        "YOLOv8",
        "RF-DETR",
        "CLIP ViT-B/32",
        "DINOv2",
        "DINOv3",
        "Amazon OpenSearch Service",
        "Amazon S3 Vectors",
        "AWS SageMaker",
        "AWS Lambda",
        "Python",
      ],
    },
    caseStudy: {
      overview:
        "My engineering contributions focused on a computer vision-based video identification and visual-similarity retrieval system designed to match television image captures against reference video content. Working across computer vision preprocessing, visual representation learning, and cloud vector search, I helped connect screen localization, image embeddings, and managed similarity retrieval on AWS—separating offline reference representation indexing from query-time image retrieval without exposing proprietary workflows.",
      problemDomain:
        "Photographs or captures of television screens rarely match clean source video frames directly. Camera angle, screen tilt, indoor background clutter, ambient glare, moiré patterns, and lighting variation break exact pixel matching and brittle perceptual hashing. Reliable video identification requires isolating the display viewport first, normalizing its geometry, and retrieving semantically closest visual representations from a vector index.",
      computerVisionApproach: {
        summary:
          "A two-stage computer vision strategy separates display localization from dense visual representation matching so each stage can be evaluated and tuned independently.",
        points: [
          "Stage 1 localizes the television screen within the captured frame using object detection models (YOLOv8 and RF-DETR) to isolate relevant display content.",
          "Stage 2 encodes normalized screen crops into dense image embeddings and executes nearest-neighbor vector similarity search against indexed reference video representations.",
        ],
      },
      imagePreprocessing: {
        summary:
          "Query images undergo targeted detection and geometric normalization before any feature extraction runs, ensuring embeddings focus strictly on the screen content.",
        points: [
          "TV screen detection with YOLOv8 and RF-DETR to locate the display boundary within varied indoor scenes.",
          "Automated image cropping to strip away surrounding walls, furniture, and non-screen background noise.",
          "Tilt correction and image preprocessing to normalize orientation and visual consistency prior to embedding generation.",
        ],
      },
      embeddingGeneration: {
        summary:
          "Visual representation learning maps both reference video frames and preprocessed television screen captures into a shared vector space suitable for similarity retrieval.",
        points: [
          "Generated image embeddings using CLIP ViT-B/32 for semantic visual matching across capture variations.",
          "Evaluated DINOv2 and DINOv3 visual representations in comparison with CLIP ViT-B/32 to study robustness against viewpoint shifts and screen capture artifacts.",
          "Executed representation generation and evaluation workloads using AWS SageMaker.",
        ],
      },
      similarityRetrieval: {
        summary:
          "A managed vector retrieval layer indexes reference image embeddings and serves low-latency nearest-neighbor queries for incoming television image captures.",
        points: [
          "Integrated Amazon OpenSearch Service and Amazon S3 Vectors for vector storage and similarity retrieval.",
          "Coordinated query-time preprocessing, embedding inference, and similarity lookup workflows using AWS Lambda and AWS SageMaker.",
          "Evaluated vector index configurations and retrieval parameters to balance retrieval quality with query responsiveness.",
        ],
      },
      technologies: [
        {
          group: "Computer Vision",
          items: [
            "YOLOv8",
            "RF-DETR",
            "CLIP ViT-B/32",
            "DINOv2",
            "DINOv3",
            "Image Preprocessing",
            "TV Screen Detection",
            "Image Cropping & Tilt Correction",
          ],
        },
        {
          group: "Machine Learning & Retrieval",
          items: [
            "Image Embeddings",
            "Vector Similarity Search",
            "Visual Representation Learning",
            "Similarity Retrieval",
            "Retrieval-Quality Evaluation",
          ],
        },
        {
          group: "Cloud Infrastructure",
          items: [
            "AWS SageMaker",
            "AWS Lambda",
            "Amazon OpenSearch Service",
            "Amazon S3 Vectors",
            "Python",
          ],
        },
      ],
      engineeringChallenges: [
        {
          challenge: "Off-angle television captures, perspective tilt, and indoor clutter",
          approach:
            "Applied TV screen detection (YOLOv8 and RF-DETR) followed by automated image cropping, tilt correction, and preprocessing before embedding generation.",
        },
        {
          challenge: "Visual domain gap between clean video frames and photographed screens",
          approach:
            "Used dense image embeddings (CLIP ViT-B/32) and evaluated self-supervised alternatives (DINOv2 and DINOv3) rather than relying on fragile pixel or hash comparisons.",
        },
        {
          challenge: "Balancing retrieval quality and query latency across vector stores",
          approach:
            "Conducted structured retrieval-quality evaluation across index configurations in Amazon OpenSearch Service and Amazon S3 Vectors under AWS SageMaker and AWS Lambda workflows.",
        },
      ],
      evaluationAndResults: {
        summary:
          "Engineering contributions established a modular workflow spanning TV screen localization, geometric preprocessing, visual representation benchmarking, and managed vector similarity retrieval on AWS.",
        points: [
          "Built and refined TV screen detection, image cropping, tilt correction, and preprocessing workflows using YOLOv8 and RF-DETR ahead of embedding inference.",
          "Conducted retrieval-quality evaluation comparing CLIP ViT-B/32, DINOv2, and DINOv3 visual representations for similarity matching.",
          "Evaluated Amazon OpenSearch Service and Amazon S3 Vectors index configurations within AWS SageMaker and AWS Lambda retrieval workflows.",
        ],
        scopeNote:
          "Internal datasets, proprietary architecture details, internal endpoints, and unpublished performance metrics are omitted to protect employer confidentiality.",
      },
    },
  },
  {
    slug: "enterprise-knowledge-assistant",
    index: "PROJECT 02",
    title: "Enterprise Knowledge Assistant",
    subtitle:
      "Source-grounded retrieval-augmented generation system combining hybrid search, reranking, and Amazon Bedrock.",
    category: "RAG · LLM · Vector Search",
    status: "standard",
    shortDescription:
      "End-to-end RAG assistant engineered for accurate, source-grounded answers over technical and enterprise documents.",
    tags: [
      "RAG",
      "LLMs",
      "Amazon Bedrock",
      "Hybrid Search",
      "Reranking",
      "Vector Search",
    ],
    hasCaseStudyPage: false,
    summaryDetails: {
      problem:
        "Standard keyword search misses semantic intent across internal documents, while ungrounded LLM generation risks hallucinated responses without verifiable citations.",
      approach: [
        "Document parsing and structure-aware text chunking paired with dense embedding generation and vector retrieval.",
        "Hybrid keyword and semantic search followed by reranking to surface the most relevant context passages.",
        "Amazon Bedrock integration producing source-grounded answers backed by systematic retrieval and answer-quality evaluation.",
      ],
      engineeringDecisions: [
        "Combine lexical keyword search with semantic vector retrieval to capture both exact identifiers/terminology and conceptual queries.",
        "Apply a dedicated reranking stage before prompt assembly to improve context precision within LLM token budgets.",
        "Enforce citation-backed grounding and evaluate retrieval quality separately from final answer quality.",
      ],
      technologies: [
        "Amazon Bedrock",
        "RAG",
        "Embeddings",
        "Hybrid Search",
        "Reranking",
        "Vector Search",
        "Python",
      ],
    },
  },
  {
    slug: "fraud-detection-risk-scoring",
    index: "PROJECT 03",
    title: "Fraud Detection and Explainable Risk Scoring",
    subtitle:
      "Imbalanced transaction-fraud classification pipeline with threshold calibration and SHAP interpretability.",
    category: "Machine Learning",
    status: "standard",
    shortDescription:
      "Explainable risk-scoring workflow built for highly imbalanced transaction classification using tree ensembles and SHAP.",
    tags: [
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "SHAP",
      "Precision-Recall",
      "Feature Engineering",
    ],
    hasCaseStudyPage: false,
    summaryDetails: {
      problem:
        "Fraudulent transactions form a small minority of events, making accuracy misleading and requiring calibrated risk scores with transparent decision explanations.",
      approach: [
        "Feature engineering and class imbalance handling tailored for skewed transaction-fraud classification.",
        "Training and benchmarking tree-based ensemble models evaluated using precision-recall curves rather than raw accuracy.",
        "Decision-threshold analysis aligned to operational false-positive tradeoffs, paired with SHAP explanations for individual risk scores.",
      ],
      engineeringDecisions: [
        "Prioritize precision-recall evaluation and threshold analysis over ROC-AUC alone under severe class imbalance.",
        "Pair gradient-boosted tree ensembles with SHAP attributions so flagged transactions carry inspectable feature-level explanations.",
      ],
      technologies: [
        "Python",
        "Scikit-learn",
        "XGBoost",
        "LightGBM",
        "SHAP",
        "Precision-Recall Evaluation",
      ],
    },
  },
  {
    slug: "chest-xray-classification",
    index: "PROJECT 04",
    title: "Chest X-ray Image Classification",
    subtitle:
      "Comparative deep-learning study across DenseNet121, EfficientNet-B1, and a custom CNN architecture.",
    category: "Deep Learning",
    status: "standard",
    shortDescription:
      "Transfer learning and custom CNN experimentation for medical radiograph classification evaluated on validation metrics.",
    tags: [
      "PyTorch",
      "DenseNet121",
      "EfficientNet-B1",
      "Custom CNN",
      "Transfer Learning",
    ],
    hasCaseStudyPage: false,
    summaryDetails: {
      problem:
        "Medical image classification requires careful preprocessing and structured model comparison to understand how pretrained backbones perform relative to custom architectures.",
      approach: [
        "Consistent image preprocessing pipeline across chest radiograph inputs.",
        "Transfer learning implementations using DenseNet121 and EfficientNet-B1 alongside a custom baseline CNN.",
        "Systematic model comparison using validation metrics to assess generalization across architectures.",
      ],
      engineeringDecisions: [
        "Benchmark a custom CNN baseline against established pretrained backbones (DenseNet121, EfficientNet-B1) under identical preprocessing and validation splits.",
        "Compare models strictly on held-out validation metrics to evaluate transfer-learning gains.",
      ],
      technologies: [
        "PyTorch",
        "TensorFlow",
        "DenseNet121",
        "EfficientNet-B1",
        "CNNs",
        "Transfer Learning",
      ],
    },
  },
];
