import { Link } from 'react-router'

export default function Nav() {
    return <nav>
        <i class="fas fa-bars"></i>
        <ul class="hidden--mobile nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/aboutMe">Bio</Link></li>
        <li><Link to="/pizza">Pizza</Link></li>
        <li><Link to="/order">Order</Link></li>
        </ul>
    </nav>
}