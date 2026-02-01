import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import Main from "../Main/Main";
import type { LayoutProps } from "./types";

const Layout = ({ children }: LayoutProps) => {
    return (
        <>
            <Header />
            <Main children={children} />
            <Footer />
        </>
    );
};

export default Layout;
