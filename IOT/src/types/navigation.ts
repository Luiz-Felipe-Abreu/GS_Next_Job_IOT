export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  Analysis: undefined;
  Resumes: undefined;
  CreateResume: { resumeId?: string };
  ViewResume: { resumeId: string };
};
