import { createBrowserRouter } from "react-router-dom";
import Layout from "../layouts/Layout";
import TeachersPage from "../pages/TeachersPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/teachers",
                element: <TeachersPage />  
            }
        ]
    }
])

export default router