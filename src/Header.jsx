import './header.css';
import { Link } from 'react-router-dom';

function Header() {
    return (
    <header className='header'>
        <Link className="header-brand" to="/" aria-label="Limenzy home">
            <span aria-hidden="true">✳</span> AGENCY
        </Link>
        <nav className='nav'>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
        </nav>
        <Link className="header-cta" to="/contact">Let’s talk <span aria-hidden="true">↗</span></Link>
    </header>
    );
}
export default Header;