import { createBrowserRouter, RouterProvider } from "react-router-dom";

//Layout
import MainLayout from "./layouts/MainLayout";

//Page
import Homepage from "./pages/Homepage";
import Aboutpage from "./pages/Aboutpage";
import Notfoundpage from "./pages/Notfoundpage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Homepage /> },
      { path: "/About", element: <Aboutpage /> },
      { path: "*", element: <Notfoundpage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
