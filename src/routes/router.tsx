import { createBrowserRouter } from "react-router";
import Root from "./root";
import RootErrorRoute from "./root-error";
import OverView from "./over-view";
import CreateView from "./create-view";
import EditView from "./edit-view";
import NotFoundRoute from "./not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <RootErrorRoute />,
    children: [
      {
        index: true,
        element: <OverView />,
      },
      {
        path: "overview",
        element: <OverView />,
      },
      {
        path: "create",
        element: <CreateView />,
      },
      {
        path: "edit/:id",
        element: <EditView />,
      },
      {
        path: "*",
        element: <NotFoundRoute />,
      },
    ],
  },
]);
