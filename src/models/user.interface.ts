
export interface IUser {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  permissions: string[];
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}
