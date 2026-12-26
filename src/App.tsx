import { RouterProvider } from "react-router";
import { router } from "./routes/router";
import "./App.scss";

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
