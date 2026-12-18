import { NavLink } from "react-router";

function getNavLinkClassName({isActive}: {isActive: boolean}){
    return isActive ? "nav-link nav-link--active" : "nav-link";
}

export function Sidebar(){
    return (
        <nav aria-label="Ana menü" className="sidebar">
        <NavLink 
        to="/"
        end
        className={getNavLinkClassName}
        >
        Görevler
        </NavLink>
        <NavLink
        to="/reports"
        className={getNavLinkClassName}
        >
        Raporlar
        </NavLink>
        </nav>
    );
}