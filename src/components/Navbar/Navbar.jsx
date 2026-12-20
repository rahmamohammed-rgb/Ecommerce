import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../../assets/images/freshcart-logo.svg';
import { useContext, useState } from 'react';
import { UserContext } from '../../Context/UserContext';
import { cartContext } from '../../Context/CartContext';

export default function Navbar() {
    const navigate = useNavigate();
    const { isLogin, setLogin } = useContext(UserContext);
    const { cartNum } = useContext(cartContext);
    
    // للتحكم في فتح وقفل القائمة في الموبايل بدون مشاكل
    const [isOpen, setIsOpen] = useState(false);

    function logOut() {
        localStorage.removeItem('userToken');
        setLogin(null);
        setIsOpen(false);
        navigate('/signin'); // تم توحيدها مع مسار Login
    }

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm sticky-top py-3">
            <div className="container">
                {/* Logo */}
                <NavLink className="navbar-brand" to="/" onClick={closeMenu}>
                    <img src={logo} alt="FreshCart Logo" />
                </NavLink>

                {/* Mobile Toggle Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-controls="navbarSupportedContent"
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>

                {/* Collapsible Content */}
                <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarSupportedContent">
                    
                    {/* Main Links */}
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 align-items-lg-center">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/" onClick={closeMenu}>
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/categories" onClick={closeMenu}>
                                Categories
                            </NavLink>
                        </li>

                        {isLogin && (
                            <>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/products" onClick={closeMenu}>
                                        Products
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/brands" onClick={closeMenu}>
                                        Brands
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link position-relative d-inline-block" to="/cart" onClick={closeMenu}>
                                        Cart
                                        <span className="badge rounded-pill text-bg-success ms-1">
                                            {cartNum}
                                        </span>
                                    </NavLink>
                                </li>
                            </>
                        )}
                    </ul>

                    {/* Right Side: Social Icons & Auth */}
                    <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-3 mt-3 mt-lg-0">
                        {/* Social Icons */}
                        <div className="d-flex align-items-center gap-3 text-secondary">
                            <a href="#instagram" className="text-reset"><i className="fa-brands fa-instagram"></i></a>
                            <a href="#facebook" className="text-reset"><i className="fa-brands fa-facebook"></i></a>
                            <a href="#tiktok" className="text-reset"><i className="fa-brands fa-tiktok"></i></a>
                            <a href="#twitter" className="text-reset"><i className="fa-brands fa-twitter"></i></a>
                            <a href="#linkedin" className="text-reset"><i className="fa-brands fa-linkedin"></i></a>
                            <a href="#youtube" className="text-reset"><i className="fa-brands fa-youtube"></i></a>
                        </div>

                        {/* Auth Buttons */}
                        <ul className="navbar-nav flex-row gap-2 align-items-center">
                            {!isLogin ? (
                                <>
                                    <li className="nav-item">
                                        <NavLink className="btn btn-outline-success btn-sm px-3" to="/signin" onClick={closeMenu}>
                                            Login
                                        </NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className="btn btn-outline-success btn-sm px-3" to="/signup" onClick={closeMenu}>
                                            Register
                                        </NavLink>
                                    </li>
                                </>
                            ) : (
                                <li className="nav-item">
                                    <button className="btn btn-outline-danger btn-sm px-3" onClick={logOut}>
                                        Logout
                                    </button>
                                </li>
                            )}
                        </ul>
                    </div>

                </div>
            </div>
        </nav>
    );
}