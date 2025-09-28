import { Link, Outlet } from "react-router-dom";
import InputForm from "../components/input_components";

export default function AppLayout() {
  return (
    <div>
      <header>
        <div className="bg-amber-50 fixed p-10 flex justify-between w-full text-black">
          <h1 className="font-bold text-2xl">Users Api</h1>
          <div className="flex gap-5 items-center justify-center">
            <Link to="/">
              <p>Users</p>
            </Link>
            <Link to="/posts">
              <p>Posts</p>
            </Link>
            <InputForm />
          </div>
        </div>
      </header>
      <main className="py-28 px-10">
        {/* Display children */}
        <Outlet />
      </main>
      {/* <footer>
        <div className="w-full p-10 bg-amber-900 flex justify-center items-center text-2xl font-bold text-white fixed bottom-0">
          <h1>Hi i'm Footer Section</h1>
        </div>
      </footer> */}
    </div>
  );
}
