export interface UserProfileResponse {
  userId: string;
  firstName: string | null;
  lastName: string | null;
  gender: string | null;
  avatarUrl: string | null;
  bio: string | null;
  dateOfBirth: string | null;
}

export interface UserProfileUpdateRequest {
  firstName: string;
  lastName: string;
  gender: string;
  bio: string | null;
  dateOfBirth: string | null;
}

export const Gender = {
  Male: "Male",
  Female: "Female",
  Other: "Other",
};
