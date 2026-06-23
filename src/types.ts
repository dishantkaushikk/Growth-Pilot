export interface BusinessInput {
  name: string;
  industry: string;
  city: string;
  googleProfileUrl: string;
  websiteUrl?: string;
  instagramHandle?: string;
}

export interface ScoreDetail {
  score: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  description: string;
  strengths: string[];
  weaknesses: string[];
}

export interface AuditScores {
  overallHealth: number;
  onlinePresence: ScoreDetail;
  socialMedia: ScoreDetail;
  seo: ScoreDetail;
  customerTrust: ScoreDetail;
}

export interface MarketingRecommendation {
  id: string;
  category: 'Customer Acquisition' | 'Retention' | 'Referral Marketing' | 'WhatsApp Marketing' | 'Instagram Growth' | 'Local Promotions';
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  impact: 'High' | 'Medium' | 'Low';
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  action: string;
  description: string;
  implementationSteps: string[];
}

export interface ContentIdea {
  title: string;
  type: 'Behind-the-scenes' | 'Customer testimonial' | 'Educational content' | 'Seasonal offer';
  description: string;
  caption: string;
  hashtags: string[];
}

export interface CalendarDay {
  day: number;
  topic: string;
  type: string;
  platform: 'Instagram' | 'Facebook' | 'Google' | 'TikTok' | 'Email';
  caption: string;
  hashtags: string[];
}

export interface SocialMediaAnalysis {
  postingFrequency: string;
  engagementQuality: string;
  brandingConsistency: string;
  summary: string;
  contentIdeas: ContentIdea[];
  calendar: CalendarDay[];
}

export interface SEOItem {
  id: string;
  section: 'Google Business Profile' | 'Local Keywords' | 'Reviews Strategy' | 'Citation Building' | 'Website Improvements';
  task: string;
  priority: 'High' | 'Medium' | 'Low';
  detail: string;
  completed: boolean;
}

export interface LocalSEOAnalysis {
  seoScore: number;
  checklist: SEOItem[];
  localKeywords: { keyword: string; searchVolume: string; competition: 'High' | 'Medium' | 'Low' }[];
}

export interface CompetitorItem {
  name: string;
  estimatedMarketShare: number;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  seoRank: number;
  reviewRating: number;
}

export interface CompetitorAnalysis {
  summary: string;
  competitors: CompetitorItem[];
}

export interface RoadmapTask {
  id: string;
  phase: '30-Day' | '60-Day' | '90-Day';
  action: string;
  expectedResult: string;
  priority: 'High' | 'Medium' | 'Low';
  estimatedCost: string;
  assignedTo: string;
}

export interface GrowthRoadmap {
  tasks: RoadmapTask[];
}

export interface GrowthReport {
  id: string;
  businessDetails: BusinessInput;
  createdAt: string;
  executiveSummary: string;
  scores: AuditScores;
  marketingRecommendations: MarketingRecommendation[];
  socialMedia: SocialMediaAnalysis;
  seo: LocalSEOAnalysis;
  competitors: CompetitorAnalysis;
  roadmap: GrowthRoadmap;
}
