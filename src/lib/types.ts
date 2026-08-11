export interface Track {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  bgGlow: string;
  prizes: string;
  topics: string[];
}

export interface Judge {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  bio: string;
  category: 'AI' | 'Web3' | 'FullStack' | 'Design' | 'Cloud';
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  tier: 'Titanium' | 'Gold' | 'Silver' | 'Community';
  website: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  category: 'Keynote' | 'Hack' | 'Workshop' | 'Food' | 'Deadline';
  speaker?: string;
  stage?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Team' | 'Hacks' | 'Logistics';
}

export interface RegistrationFormData {
  teamName: string;
  trackId: string;
  leaderName: string;
  leaderEmail: string;
  leaderPhone: string;
  leaderCollege: string;
  leaderYear: string;
  leaderGithub: string;
  member2Name: string;
  member2Email: string;
  member3Name: string;
  member3Email: string;
  member4Name: string;
  member4Email: string;
  projectPitch: string;
}
