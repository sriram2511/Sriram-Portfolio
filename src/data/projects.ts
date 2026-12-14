import type { ProjectItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    slug: "snap2it",
    index: "PROJECT 01",
    title: "Snap2It — Video Identification System",
    subtitle:
      "Computer vision and vector-retrieval pipeline that identifies which video advertisement a television photograph belongs to.",
    category: "Computer Vision · Vector Retrieval · AWS",
    status: "featured",
    shortDescription:
      "A computer vision-based system designed to identify which video advertisement a television photograph belongs to.",
    tags: [
      "CLIP ViT-B/32",
      "YOLOv8",
      "RF-DETR",
      "OpenSearch",
      "S3 Vectors",
      "SageMaker",
      "Lambda",
      "Python",
    ],
    hasCaseStudyPage: true,
    confidentialityNote:
      "Architecture and engineering summary only. Proprietary company endpoints, internal datasets, and client details are intentionally omitted.",
    summaryDetails: {
      problem:
        "Photographs of television screens introduce perspective skew, tilt, indoor background clutter, and lighting variation that break pixel-level matching against reference broadcast videos.",
      approach: [
        "TV screen detection using RF-DETR and YOLOv8 followed by cropping, tilt correction, and image preprocessing.",
        "Frame extraction from reference video advertisements and visual embedding generation using CLIP ViT-B/32, alongside representation comparisons with DINOv2 and DINOv3.",
        "Vector indexing and similarity retrieval using Amazon OpenSearch and S3 Vectors, orchestrated across AWS Lambda and SageMaker.",
      ],
      engineeringDecisions: [
        "Isolate, crop, and tilt-correct the TV display prior to embedding so surrounding room context does not distort similarity matching.",
        "Decouple offline reference frame indexing from query-time search orchestration for predictable scaling.",
        "Evaluate OpenSearch and S3 Vectors index configurations across retrieval quality and query latency.",
      ],
      results: [
        "Delivered an end-to-end visual identification workflow connecting screen localization, preprocessing, embedding generation, and managed vector similarity retrieval on AWS.",
      ],
      technologies: [
        "CLIP ViT-B/32",
        "YOLOv8",
        "RF-DETR",
        "OpenSearch",
        "S3 Vectors",
        "SageMaker",
        "Lambda",
        "Python",
      ],
    },
    caseStudy: {
      overview:
        "Snap2It is a computer vision identification system built to resolve a visual matching problem: given a photograph of a television screen, determine which reference video advertisement it belongs to. The system pairs screen-localized preprocessing with semantic visual embeddings and managed vector similarity retrieval on AWS.",
      problem:
        "Real-world photographs of television screens rarely align cleanly with broadcast source frames. Camera angle, screen tilt, moire artifacts, ambient glare, and surrounding room furniture make exact pixel comparison or perceptual hashing unreliable. Effective identification requires isolating the display viewport first, normalizing its geometry, and retrieving semantically closest frames from an indexed reference library.",
      architectureSummary:
        "The system is structured into two decoupled paths: an offline indexing pipeline that extracts frames from reference video advertisements and populates managed vector indexes, and a query-time identification pipeline orchestrated via AWS Lambda and SageMaker that detects, crops, and tilt-corrects the TV screen before similarity search.",
      ingestionPipeline: [
        {
          label: "01. Video Frame Extraction",
          detail:
            "Reference video advertisements are sampled into representative frames prepared for visual indexing.",
          tech: "Python · AWS S3",
        },
        {
          label: "02. Visual Embedding Generation",
          detail:
            "Reference frames are encoded using CLIP ViT-B/32, with DINOv2 and DINOv3 evaluated for visual-similarity representation quality.",
          tech: "CLIP ViT-B/32 · AWS SageMaker",
        },
        {
          label: "03. Vector Indexing",
          detail:
            "Embeddings and advertisement metadata are indexed in managed vector stores tuned for retrieval quality and query latency.",
          tech: "OpenSearch · S3 Vectors",
        },
      ],
      queryPipeline: [
        {
          label: "01. Search Orchestration",
          detail:
            "Incoming TV photographs enter serverless search orchestration that coordinates detection, embedding, and retrieval.",
          tech: "AWS Lambda · Python",
        },
        {
          label: "02. Screen Detection, Crop & Tilt Correction",
          detail:
            "RF-DETR and YOLOv8 localize the television display, crop surrounding clutter, and apply tilt correction and preprocessing.",
          tech: "RF-DETR · YOLOv8",
        },
        {
          label: "03. Embedding & Similarity Retrieval",
          detail:
            "The normalized screen crop is embedded and queried against indexed reference frames via nearest-neighbor vector search.",
          tech: "CLIP ViT-B/32 · Vector Search",
        },
      ],
      technicalApproach: [
        {
          heading: "TV Screen Localization, Cropping & Tilt Correction",
          detail:
            "RF-DETR and YOLOv8 detect the television screen boundary so background walls and furniture are removed, followed by tilt correction and image preprocessing before feature extraction.",
        },
        {
          heading: "Visual Representation Evaluation",
          detail:
            "Evaluated CLIP ViT-B/32 embeddings alongside DINOv2 and DINOv3 visual representations to assess robustness across viewpoint shifts, lighting changes, and screen capture artifacts.",
        },
        {
          heading: "Managed Vector Indexing & Search Orchestration",
          detail:
            "Integrated Amazon OpenSearch and Amazon S3 Vectors for similarity retrieval, evaluating index configurations for retrieval quality and query latency under AWS Lambda and SageMaker orchestration.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Preprocess and tilt-correct detected TV screens before embedding",
          rationale:
            "Removing room background and correcting geometric tilt focuses the visual encoder strictly on broadcast frame content.",
        },
        {
          decision: "Compare CLIP ViT-B/32 with DINOv2 and DINOv3 embeddings",
          rationale:
            "Benchmarking multimodal vs. self-supervised vision representations clarifies how each handles fine-grained frame matching under screen distortion.",
        },
        {
          decision: "Decoupled indexing and query pipelines via SageMaker and Lambda",
          rationale:
            "Separating batch video frame indexing from serverless query orchestration keeps runtime matching modular and easier to scale.",
        },
        {
          decision: "Evaluate OpenSearch and S3 Vectors index configurations",
          rationale:
            "Testing managed vector backends and index settings directly informs the tradeoff between retrieval quality and query latency.",
        },
      ],
      challenges: [
        {
          challenge: "Off-angle camera capture, perspective tilt, and indoor clutter",
          solution:
            "Combined RF-DETR and YOLOv8 screen detection with automated cropping, tilt correction, and image preprocessing ahead of embedding.",
        },
        {
          challenge: "Visual degradation between clean broadcast frames and photographed screens",
          solution:
            "Used dense vision embeddings (CLIP ViT-B/32, compared against DINOv2 and DINOv3) rather than brittle pixel or hash matching.",
        },
        {
          challenge: "Balancing retrieval quality against query latency",
          solution:
            "Evaluated vector index configurations across Amazon OpenSearch and Amazon S3 Vectors under orchestrated AWS Lambda and SageMaker workflows.",
        },
      ],
      results: {
        summary:
          "Built a modular visual identification architecture covering TV screen detection, cropping and tilt correction, frame extraction, embedding generation, managed vector indexing, and AWS search orchestration.",
        points: [
          "Integrated RF-DETR and YOLOv8 preprocessing ahead of CLIP ViT-B/32 visual matching.",
          "Evaluated representation families (CLIP ViT-B/32, DINOv2, DINOv3) and vector index configurations across Amazon OpenSearch and S3 Vectors.",
        ],
      },
      technologies: [
        {
          group: "Computer Vision & Representations",
          items: ["CLIP ViT-B/32", "YOLOv8", "RF-DETR", "DINOv2", "DINOv3"],
        },
        {
          group: "Vector Search & Storage",
          items: ["Amazon OpenSearch", "Amazon S3 Vectors", "Similarity Retrieval"],
        },
        {
          group: "Cloud & Orchestration",
          items: ["AWS SageMaker", "AWS Lambda", "Python"],
        },
      ],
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
