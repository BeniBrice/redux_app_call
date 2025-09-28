import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../views/app_layout";
import UserPage from "../features/users_list/pages/user_page";
import PostPage from "../features/post_list/pages/post_page";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <div>Eroro this page doesn't exist</div>,
    children: [
      {
        index: true,
        element: <UserPage />,
      },
      {
        path: "posts",
        element: <PostPage />,
      },
    ],
  },
]);

export default router;
