import { MagnifyingGlassIcon, SquareLogoIcon } from "@phosphor-icons/react"
import "./navbar.css"

const Navbar = () => {
    return (
        <nav>
            <div className="firstnav">
                <div className="logo">
                    <SquareLogoIcon size={36} color="#2563eb" />
                    <p>Frontpage</p>
                </div>
                <p>Feed</p>
                <p>Digest</p>
                <p>Discover</p>
            </div>
            <div className="secondnav">
                <div className="searchbar">
                    <MagnifyingGlassIcon color="#8b949e" className="magicon" />
                    <input type="text" name="" id="search" placeholder="Search articles..." />
                    <div className="tick">/</div>
                </div>
                <div className="plus">+</div>
                <div className="profilepic">MS</div>
            </div>
        </nav>
    )
}

export default Navbar