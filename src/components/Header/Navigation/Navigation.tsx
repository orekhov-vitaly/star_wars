import { v4 } from "uuid";
import NavItem from "../NavItem/NavItem";
import { navLinksData } from "./data";
import type { NavLink } from "./types";

const Navigation = () => {
    const navLinks = navLinksData.map(({ path, name }: NavLink) => {
        return <NavItem key={v4()} path={path} name={name} />;
    });
    return (
        <ul className="nav-list">
            {navLinks}
        </ul>
    );
};

export default Navigation;
