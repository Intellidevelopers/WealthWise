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
};
