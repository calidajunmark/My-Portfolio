import { NavLink } from "react-router-dom";

function Navbar() {
    return (
            <nav>
                <strong>Jun Mark Calida</strong>

                <div>
                    <NavLink to = "/"> Home</NavLink>
                    <NavLink to = "/About"> About</NavLink>
                    <NavLink to = "/Project"> Projects </NavLink>
                    <NavLink to = "/contact"> Contacts </NavLink>
                    <NavLink to = "/guestbook"> Guest Book </NavLink>
                </div>  
            </nav>

    );
}

export default Navbar;