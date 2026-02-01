import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import type { RoutePage } from "./routes/types";
import { routesData } from "./routes/routes";

function App() {
    const routes = routesData.map(({ path, element }: RoutePage) => {
        return <Route path={path} element={element} />;
    });

    return (
        <BrowserRouter>
            <Layout>
                <Routes>{routes}</Routes>
            </Layout>
        </BrowserRouter>
    );
}

export default App;
