export type ContactSubmission = {
  email: string;
  message: string;
  name: string;
};

export type ContactFieldErrors = Partial<
  Record<keyof ContactSubmission, string>
>;

export type ContactApiResponse = {
  errors?: ContactFieldErrors;
  message: string;
  success: boolean;
};
