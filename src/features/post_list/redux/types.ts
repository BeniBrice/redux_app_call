import type { Post } from "../../../models/posts";

export interface postState {
  isLoading: boolean;
  hasError: boolean;
  error: undefined | string;
  postData: postData;
}

interface postData {
  totalPages: number;
  postData: Array<Post>;
}
