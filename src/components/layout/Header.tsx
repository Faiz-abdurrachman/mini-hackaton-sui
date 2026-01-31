import { Link, useLocation } from 'react-router-dom'
import { ConnectButton, useCurrentAccount } from '@mysten/dapp-kit'
import './Header.css'

const Header = () => {
    const location = useLocation()
    const account = useCurrentAccount()

    const isActive = (path: string) => location.pathname === path

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    <div className="logo-icon">
                        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="20" cy="20" r="18" stroke="url(#gradient)" strokeWidth="3" fill="none" />
                            <circle cx="20" cy="20" r="10" fill="url(#gradient)" />
                            <defs>
                                <linearGradient id="gradient" x1="0" y1="0" x2="40" y2="40">
                                    <stop offset="0%" stopColor="#4DA2FF" />
                                    <stop offset="100%" stopColor="#00D9FF" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <span className="logo-text">
                        <span className="logo-main">Sui</span>
                        <span className="logo-sub">Arisan</span>
                    </span>
                </Link>

                <nav className="nav">
                    <Link
                        to="/"
                        className={`nav-link ${isActive('/') ? 'active' : ''}`}
                    >
                        Home
                    </Link>
                    <Link
                        to="/dashboard"
                        className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
                    >
                        Dashboard
                    </Link>
                    <Link
                        to="/create"
                        className={`nav-link ${isActive('/create') ? 'active' : ''}`}
                    >
                        Create Pot
                    </Link>
                </nav>

                <div className="header-actions">
                    {account && (
                        <div className="network-badge">
                            <span className="network-dot"></span>
                            Testnet
                        </div>
                    )}
                    <ConnectButton />
                </div>
            </div>
        </header>
    )
}

export default Header
