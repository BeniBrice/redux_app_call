import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import UserCart from "../components/user_card";
import { selectUser } from "../redux/user_selector";
import { fetchUsers } from "../redux/userSlice";

export default function UserPage() {
  const { isLoading, users, hasError, error } = useAppSelector(selectUser);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (users.length === 0) {
      dispatch(fetchUsers());
    }
  }, [dispatch, users.length]);

  if (isLoading) return <p>Is Loading ........</p>;
  if (hasError) return <p>{error}</p>;
  return (
    <div className="grid grid-cols-3 gap-4 p-5 h-[100vh]">
      {users.map((user) => (
        <UserCart key={user.id} user={user} />
      ))}
    </div>
  );
}
