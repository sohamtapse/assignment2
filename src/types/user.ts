export interface User {
  documentId: string;
  Name: string;
  email: string;
  phone: number;
  is_active: boolean;
}

export interface GetUsersResponse {
  userDbs: User[];
}

export type UserFormInput = Omit<User, "documentId">;
