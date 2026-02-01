import Navigation from "./Navigation/Navigation";

const Header = () => {
    return (
        <header>
            <div className="header-logo"><img src={"/src/assets/images/logo.png"}/></div>
            <nav>
                <Navigation />
            </nav>
        </header>
    );
};

export default Header;
