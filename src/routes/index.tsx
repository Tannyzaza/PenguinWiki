    import { createBrowserRouter, RouterProvider } from "react-router";
    import MainLayout from "@/layouts/MainLayout";
    import Home from "@/pages/Home";
    import CategoryPages from "@/pages/CategoryPages";
    import Content from "@/pages/Content";
    import Content2 from "@/pages/Content2";
    import Content3 from "@/pages/Content3";
    import Content4 from "@/pages/Content4";
    import Content5 from "@/pages/Content5";
    import Content6 from "@/pages/Content6";
    import Content7 from "@/pages/Content7";
    import Content8 from "@/pages/Content8";
    import Content9 from "@/pages/Content9";
    import Create_account from "@/pages/Create_account";
    import Login from "@/pages/Login";


    const router = createBrowserRouter([
        {
            path: "/",
            element: <MainLayout />,
            children: [
                {
                    index: true,
                    element: <Home />
                },

                {
                    path: "/Category",
                    element: <CategoryPages />
                },

                {
                    path: "/Content",
                    element: <Content />
                },

                
                {
                    path: "/Content2",
                    element: <Content2 />
                },

                
                {
                    path: "/Content3",
                    element: <Content3 />
                },

                
                {
                    path: "/Content4",
                    element: <Content4 />
                },

                
                {
                    path: "/Content5",
                    element: <Content5 />
                },

                
                {
                    path: "/Content6",
                    element: <Content6 />
                },

                
                {
                    path: "/Content7",
                    element: <Content7 />
                },

                
                {
                    path: "/Content8",
                    element: <Content8 />
                },

                
                {
                    path: "/Content9",
                    element: <Content9 />
                },

                {
                    path: "/Create",
                    element: <Create_account/>
                },

                {
                    path: "/Login",
                    element: <Login/>
                },
                            
            ]
        }
    ])

    export const AppRouter = ()=> {
        return <RouterProvider router={router} />
        
    }