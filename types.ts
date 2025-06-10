// types.ts
export type RootStackParamList = {
  Welcome: undefined;
  Onboarding: undefined;
  Signup: undefined;
  Login: undefined; 
  EmailVerify: undefined;
  Info: undefined;
  Main: undefined; // This will be your bottom tab navigator
  CourseDetails: { courseId: string }; // Assuming you pass a courseId to the CourseDetails screen
  AIChatbotScreen: undefined;
  ProgrammingScreen: undefined;
  KnowledgeBaseScreen: undefined;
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
};
