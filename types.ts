// types.ts
import AllCategories from './screens/AllCategories';
// Define Course type or import it if defined elsewhere


// types/course.d.ts or similar
export interface Course {
  id: string;
  _id: string;
  title: string;
  description: string;
  duration: string;
  price: number;
  thumbnail: string;
  video?: string;
  instructor: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
  rating?: number;
  lessons?: Array<{
    id: string;
    title: string;
    duration: string;
    videoUrl: string;
    watched?: boolean;
  }>;
  comments?: {
    id: string;
    user: string;
    content: string;
    createdAt: string;
  }[];
}

export type RootStackParamList = {
  Welcome: undefined;
  Onboarding: undefined;
  Signup: undefined;
  Login: undefined; 
  EmailVerify: { email: string }; 
  Info: undefined;
  Main: undefined; // This will be your bottom tab navigator
  CourseDetails: {
     course: Course 
     courseId: string;
     isPaid: boolean;
  };
  AIChatbotScreen: undefined;
  ProgrammingScreen: undefined;
KnowledgeBaseScreen: { courseId: string };
  DesignHubScreen: undefined;
  CommunityForumScreen: undefined;
  ForexTradingScreen: undefined;
  Communities: undefined;
  ExploreServices: undefined;
  Playground: undefined;
   OutPut: {
    code: string;
    language: string;
  };
  Canva: undefined;
  ChatMessagesListScreen: undefined;
  ChatScreen: {
    userId: string;
    userName: string;
    avatar: string;
    lastMessage?: string;
    messages?: []; // Optional, if you want to pass initial messages
    conversationId: {
      _id: string;
    };
    participant: {
      _id: string;
      firstName: string;
      lastName: string;
      avatar: string;
    };
  };
  Notification: undefined;
  Settings: undefined;
  Store: undefined;
  Forex: undefined;
  Comingsoon: undefined;
  VideoCall: undefined;
  VoiceCall: undefined;
  SubscriptionCover: undefined;
  SubscriptionPlans: undefined;
  CoursePaymentSummary: undefined;
  CategoryPage: {
    categoryId: string;
    categoryTitle: string;
  },
  AllCategories: undefined;
  Quize: undefined;
  Network: undefined;
  Courses: undefined;
WebViewScreen: {
    url: string;
    courseId: string;
    userEmail: string;
    userFullName: string; // Add this
  };
  UpdateProfile: undefined;
  AuthLoading: undefined;
  Help: undefined;
  Privacy: undefined;
  Terms: undefined;
  StudyTracker: undefined;
  Filter: undefined;
  Live: undefined;
  Personalization: undefined;
  PersonalizationScreen: undefined;
  WriteReview: { courseId: string; instructorId: string };
  ForgotPassword: undefined;
  ForgotOtpVerify: { email: string };
  CreateNewPassword: { email: string };
  PaymentScreen: { paymentUrl: string; courseId: string, title: string };
  PaymentSuccess: { courseId: string };
  PaymentFailed: { courseId: string };
};
