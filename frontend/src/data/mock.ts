import { 
  SiteInfo, 
  Statement, 
  PolicyStatement, 
  Service, 
  TeamMember, 
  FAQ,
  ContactFormData 
} from '../types';

export const siteInfo: SiteInfo = {
  name: "New Dawn Pathways",
  tagline: "A New Beginning, A Brighter Tomorrow",
  phone: "720-978-8077",
  email: "info@newdawnpathways.com",
  address: "5635 E. Nebraska Way, Denver, CO 80224",
  veteranFriendly: true,
  founded: "2025"
};

export const missionStatement: Statement = {
  title: "Our Mission",
  content: "To provide a safe, supportive, and structured environment where individuals recovering from addiction can rebuild their lives with dignity, accountability, and hope. We are committed to empowering residents through evidence-based practices, compassionate care, and comprehensive support services."
};

export const visionStatement: Statement = {
  title: "Our Vision",
  content: "To be a leading provider of recovery housing, recognized for our commitment to lasting sobriety, personal growth, and successful reintegration into society. We envision a community where every individual has the opportunity to heal, transform, and thrive."
};

export const policyStatement: PolicyStatement = {
  title: "Our Policies",
  content: "New Dawn Pathways maintains strict policies designed to protect the safety and recovery of all residents. We enforce a zero-tolerance policy for substance use, require regular drug testing, mandate participation in recovery programs, and expect all residents to contribute to maintaining a clean, respectful living environment. Our policies are grounded in fairness, accountability, and the collective commitment to sobriety.",
  keyPolicies: [
    {
      title: "Zero Tolerance",
      description: "Absolutely no drugs or alcohol on premises"
    },
    {
      title: "Regular Testing",
      description: "Random and scheduled drug screening for all residents"
    },
    {
      title: "Program Participation",
      description: "Active engagement in recovery meetings and activities"
    },
    {
      title: "House Responsibilities",
      description: "All residents contribute to maintaining the facility"
    },
    {
      title: "Curfew & Structure",
      description: "Consistent daily schedules promote accountability"
    },
    {
      title: "Visitor Guidelines",
      description: "Controlled visiting hours to maintain safe environment"
    }
  ]
};

export const services: Service[] = [
  {
    id: 1,
    title: "Healthcare Management",
    description: "24/7 oversight by experienced nursing staff with 35+ years combined experience in addiction recovery",
    icon: "heart-pulse"
  },
  {
    id: 2,
    title: "Veterans Support",
    description: "Specialized programs and understanding for veterans transitioning to civilian life. We honor your service.",
    icon: "shield"
  },
  {
    id: 3,
    title: "Structured Living",
    description: "Safe, comfortable housing with clear expectations and supportive community atmosphere",
    icon: "home"
  },
  {
    id: 4,
    title: "Recovery Programs",
    description: "Access to 12-step meetings, group therapy, and individualized recovery planning",
    icon: "users"
  },
  {
    id: 5,
    title: "Life Skills Training",
    description: "Job readiness, financial literacy, and daily living skills to support independence",
    icon: "briefcase"
  },
  {
    id: 6,
    title: "Case Management",
    description: "Personalized support connecting residents to resources, employment, and continued care",
    icon: "clipboard-list"
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Professional Nursing Staff",
    role: "Healthcare Management",
    experience: "35+ Years Combined Experience",
    description: "Our dedicated nursing team brings over three decades of specialized experience in addiction medicine, mental health, and recovery support. They provide compassionate, evidence-based care while maintaining clinical oversight of all residents."
  }
];

export const faqs: FAQ[] = [
  {
    id: 1,
    question: "What is sober living housing?",
    answer: "Sober living housing provides a structured, substance-free environment for individuals in recovery. It bridges the gap between intensive treatment and independent living, offering support, accountability, and community."
  },
  {
    id: 2,
    question: "Do you offer support for veterans?",
    answer: "Absolutely! We proudly support veterans and understand the unique challenges faced during the transition to civilian life. Our team is experienced in working with veterans and can connect you with VA benefits and specialized resources for those who have served."
  },
  {
    id: 3,
    question: "How long can residents stay?",
    answer: "Length of stay varies based on individual needs and progress. Many residents stay 3-6 months, though some may benefit from longer-term support. We work with each resident to determine the appropriate timeline."
  },
  {
    id: 4,
    question: "What makes New Dawn Pathways different?",
    answer: "Our healthcare-focused approach sets us apart. With experienced nursing staff providing 24/7 oversight, we offer medical expertise that many sober living facilities don't provide, ensuring comprehensive care for our residents."
  },
  {
    id: 5,
    question: "What are the admission requirements?",
    answer: "Residents must be committed to sobriety, willing to comply with house rules, participate in recovery programs, and pass an initial drug screening. Most residents come from treatment programs or are actively working a recovery program."
  },
  {
    id: 6,
    question: "Is employment required?",
    answer: "Residents are expected to be actively seeking employment, attending school, or participating in vocational training. We support residents in developing work skills and finding meaningful employment as part of their recovery journey."
  }
];

// Mock function for development (will be replaced by Supabase)
export const mockContactSubmit = async (formData: ContactFormData): Promise<{ success: boolean; message: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Mock contact form submission:", formData);
      resolve({
        success: true,
        message: "Thank you for reaching out. We'll contact you within 24 hours."
      });
    }, 1000);
  });
};
