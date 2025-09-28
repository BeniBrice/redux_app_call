import type { User } from "../../../models/user_models";

export interface UsersState {
  isLoading: boolean;
  users: Array<User>;
  hasError: boolean;
  error?: string;
}
