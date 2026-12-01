export type UpdateUserBioData = {
  name: string;
};

export type ConfirmUserEmailData = {
  code: string;
  emailAddress: string;
};

export type ResendUserEmailData = {
  emailAddress: string;
};

export type UploadUserImageData = {
  file: File;
};

export type RequestEmailChangeData = {
  newEmailAddress: string;
};

export type ConfirmEmailChangeData = {
  newEmailAddress: string;
  code: string;
};

export type RequestPasswordChangeData = {
  currentPassword: string;
  newPassword: string;
};

export type ConfirmPasswordChangeData = {
  code: string;
};
