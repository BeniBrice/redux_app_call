import { PostShema, type Post } from "../../../models/posts";
import getDataWithPagination, {
  type returnType,
} from "../../../utils/functions/fetch_api";

interface props {
  userId?: string;
  curretPage: string;
}

async function postApi({
  userId,
  curretPage,
}: props): Promise<returnType<Post>> {
  const result = await getDataWithPagination<Post>({
    url: "https://jsonplaceholder.typicode.com/posts",
    currentPage: curretPage,
    limit: "5",
    schema: PostShema,
    extraParameter: userId,
    extraParameterName: "userId",
  });

  return result;
}

export default postApi;
