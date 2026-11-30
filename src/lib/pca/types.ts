export type Choice = {
  key: string;
  text: string;
};

export type LearnMore = {
  title: string;
  url: string;
};

export type Question = {
  id: number;
  status: string;
  topic: string;
  source: string;
  stem: string;
  choices: Choice[];
  correct: string;
  explanation: string;
  learnMore: LearnMore[];
};

export type QuestionSummary = {
  id: number;
  status: string;
  topic: string;
  stemPreview: string;
};

export type AccessState =
  | {
      allowed: true;
      email: string;
      name: string;
      localPreview: boolean;
      total: number;
      topics: string[];
    }
  | {
      allowed: false;
      reason: string;
      email: string | null;
      name: string | null;
      message: string;
    };

export type ProgressMap = Record<
  string,
  {
    seen?: boolean;
    bookmarked?: boolean;
    lastChoice?: string;
    correct?: boolean;
  }
>;
