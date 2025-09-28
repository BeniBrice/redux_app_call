import type { Post } from "../../../models/posts";

export default function PostCart(post: { post: Post }) {
  return (
    <div className="flex flex-col justify-start items-start rounded-2xl shadow-2xl bg-white inset-shadow-2xs p-5">
      <h1 className="font-bold">Id:{post.post.id}</h1>
      <h2>{post.post.title} </h2>
      <span className="italic">{post.post.body}</span>
    </div>
  );
}
