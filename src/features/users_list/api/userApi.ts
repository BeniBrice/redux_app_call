import { UserSchema, type User } from "../../../models/user_models";
import z from "zod";

async function userApi(): Promise<Array<User>> {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!response.ok) throw "Error while getting user List.......";
  console.log("Current response status", response.status);
  const data = await response.json();

  return z.array(UserSchema).parse(data);
}

export default userApi;
