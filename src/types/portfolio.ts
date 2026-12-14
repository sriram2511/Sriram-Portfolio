export interface ProfileLinks {
  github: string;
  linkedin: string;
  portfolio: string;
  email: string;
  phone: string;
}

export interface LanguageProficiency {
  language: string;
  proficiency: string;
}

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  education: string;
  employer: string;
  headlineLines: [string, string];
  secondaryTagline: string;
  subheadline: string;
  personalityNote: string;
  aboutParagraphs: string[];
  focusAreas: string[];
  languages: LanguageProficiency[];
  links: ProfileLinks;
}

export interface ExperienceMetric {
  label: string;
  value: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  period: string;
  isCurrent: boolean;
  summary: string;
  responsibilities: string[];
  metrics?: ExperienceMetric[];
  technologies: string[];
}

export interface ExperienceGroup {
  company: string;
  location?: string;
  roles: ExperienceItem[];
}

export interface CaseStudyDetailBlock {
  summary: string;
  points: string[];
}

export interface ProjectSummaryDetails {
  problem: string;
  approach: string[];
  engineeringDecisions: string[];
  results?: string[];
  technologies: string[];
}

export interface ProjectCaseStudy {
  overview: string;
  problemDomain: string;
  computerVisionApproach: CaseStudyDetailBlock;
  imagePreprocessing: CaseStudyDetailBlock;
  embeddingGeneration: CaseStudyDetailBlock;
  similarityRetrieval: CaseStudyDetailBlock;
  technologies: {
    group: string;
    items: string[];
  }[];
  engineeringChallenges: {
    challenge: string;
    approach: string;
  }[];
  evaluationAndResults: {
    summary: string;
    points: string[];
    scopeNote?: string;
  };
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: "featured" | "standard";
  shortDescription: string;
  tags: string[];
  hasCaseStudyPage: boolean;
  confidentialityNote?: string;
  summaryDetails: ProjectSummaryDetails;
  caseStudy?: ProjectCaseStudy;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  gpa: string;
  period: string;
}

export interface CertificationItem {
  issuer: string;
  title: string;
  highlight?: string;
}
