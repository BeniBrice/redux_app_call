import type { User } from "../../../models/user_models";

export default function UserCart({ user }: { user: User }) {
  return (
    <div className="p-5 rounded-2xl shadow-2xl inset-shadow-2xs bg-white flex items-center justify-start gap-5">
      <div className="rounded-full h-20 w-20 bg-amber-300"></div>

      <div className="flex flex-col">
        <h1 className="font-bold">{user.name} </h1>
        <p>{user.username}</p>
        <p>{user.email}</p>
        <p>{user.phone}</p>
        <p>{user.address.city}</p>
      </div>
    </div>
  );
}
