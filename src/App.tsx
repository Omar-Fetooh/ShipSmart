import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Index from "./pages";
import NotFound from "./pages/NotFound";
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Index />
    ),
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
