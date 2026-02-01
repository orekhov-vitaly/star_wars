import { NavLink } from "react-router-dom";
import type { NavLinkProps } from "./types";
import transitionSound from "/audio/flash-1.mp3";
import useSound from "use-sound";

const NavItem = ({ path, name }: NavLinkProps) => {
    const [transition] = useSound(transitionSound);
    return (
        <NavLink to={path} className="nav-item" onClick={transition}>
            <span>
                {name}
                <span>{name}</span>
            </span>
        </NavLink>
    );
};

export default NavItem;
