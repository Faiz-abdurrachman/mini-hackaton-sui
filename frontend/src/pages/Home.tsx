import { Link } from 'react-router-dom'
import { useCurrentAccount } from '@mysten/dapp-kit'
import './Home.css'

const Home = () => {
    const account = useCurrentAccount()

    const features = [
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
            ),
            title: 'Aman & Transparan',
            description: 'Dana dikunci di smart contract Sui, semua transaksi tercatat on-chain dan bisa diaudit siapa saja.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
            ),
            title: 'Undian Fair',
            description: 'Menggunakan native randomness Sui yang cryptographically secure untuk pemilihan pemenang.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
            ),
            title: 'Biaya Rendah',
            description: 'Gas fee super rendah berkat teknologi Sui blockchain yang efisien.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            ),
            title: 'Tanpa Batas',
            description: 'Arisan lintas wilayah dan internasional tanpa hambatan transfer atau biaya tinggi.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
            title: 'Trustless',
            description: 'Tidak perlu percaya pada admin. Smart contract yang mengatur segalanya secara otomatis.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
            ),
            title: 'Mudah Digunakan',
            description: 'Cukup connect wallet Sui, join pot, dan deposit. Sesimpel itu!'
        }
    ]

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content container">
                    <div className="hero-badge animate-slideDown">
                        <span className="badge badge-primary">Built on Sui Blockchain</span>
                    </div>

                    <h1 className="hero-title animate-slideUp">
                        Arisan Digital
                        <span className="gradient-text"> On-Chain</span>
                    </h1>

                    <p className="hero-description animate-slideUp">
                        Revolusi arisan tradisional Indonesia dengan teknologi blockchain Sui.
                        Aman, transparan, dan fair untuk semua anggota.
                    </p>

                    <div className="hero-actions animate-slideUp">
                        {account ? (
                            <>
                                <Link to="/create" className="btn btn-primary btn-lg">
                                    Buat Pot Baru
                                </Link>
                                <Link to="/dashboard" className="btn btn-secondary btn-lg">
                                    Lihat Dashboard
                                </Link>
                            </>
                        ) : (
                            <div className="hero-connect-prompt">
                                <p className="text-secondary mb-md">Connect wallet untuk memulai</p>
                                <div className="hero-wallet-hint">
                                    <span className="pulse-dot"></span>
                                    <span>Klik "Connect Wallet" di atas</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Stats */}
                    <div className="hero-stats animate-fadeIn">
                        <div className="stat">
                            <span className="stat-value">1,000+</span>
                            <span className="stat-label">Pot Aktif</span>
                        </div>
                        <div className="stat">
                            <span className="stat-value">50K+</span>
                            <span className="stat-label">SUI Terkumpul</span>
                        </div>
                        <div className="stat">
                            <span className="stat-value">5,000+</span>
                            <span className="stat-label">Anggota</span>
                        </div>
                    </div>
                </div>

                {/* Hero Visual */}
                <div className="hero-visual">
                    <div className="floating-card card-1">
                        <div className="mini-pot">
                            <div className="pot-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="8" r="7" />
                                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                </svg>
                            </div>
                            <span className="pot-amount">500 SUI</span>
                        </div>
                    </div>
                    <div className="floating-card card-2">
                        <div className="mini-pot">
                            <div className="pot-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </div>
                            <span className="pot-amount">12 Members</span>
                        </div>
                    </div>
                    <div className="floating-card card-3">
                        <div className="mini-pot">
                            <div className="pot-icon winner">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </div>
                            <span className="pot-amount">Winner!</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="how-it-works container">
                <h2 className="section-title text-center">
                    Cara Kerja
                    <span className="gradient-text"> Sui Arisan</span>
                </h2>

                <div className="steps">
                    <div className="step">
                        <div className="step-number">1</div>
                        <div className="step-content">
                            <h3>Buat atau Join Pot</h3>
                            <p>Admin membuat pot arisan baru dengan daftar member. Anggota join dengan connect wallet.</p>
                        </div>
                    </div>

                    <div className="step-connector"></div>

                    <div className="step">
                        <div className="step-number">2</div>
                        <div className="step-content">
                            <h3>Deposit SUI</h3>
                            <p>Setiap anggota deposit SUI sesuai nominal yang ditentukan. Dana tersimpan aman di smart contract.</p>
                        </div>
                    </div>

                    <div className="step-connector"></div>

                    <div className="step">
                        <div className="step-number">3</div>
                        <div className="step-content">
                            <h3>Undian Random</h3>
                            <p>Saat pot penuh, admin trigger undian. Pemenang dipilih dengan native randomness Sui yang fair.</p>
                        </div>
                    </div>

                    <div className="step-connector"></div>

                    <div className="step">
                        <div className="step-number">4</div>
                        <div className="step-content">
                            <h3>Terima Dana</h3>
                            <p>Pemenang otomatis menerima seluruh dana pot. Proses berulang sampai semua anggota menang.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features container">
                <h2 className="section-title text-center">
                    Kenapa Pilih
                    <span className="gradient-text"> Sui Arisan?</span>
                </h2>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="feature-card card"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta container">
                <div className="cta-card card-glass">
                    <div className="cta-content">
                        <h2>Siap Mulai Arisan Digital?</h2>
                        <p>Join ribuan orang Indonesia yang sudah menikmati arisan on-chain yang aman dan fair.</p>
                        {account ? (
                            <Link to="/create" className="btn btn-gold btn-lg">
                                Buat Pot Sekarang
                            </Link>
                        ) : (
                            <p className="text-secondary">Connect wallet untuk memulai</p>
                        )}
                    </div>
                    <div className="cta-decoration">
                        <div className="cta-circle"></div>
                        <div className="cta-circle"></div>
                        <div className="cta-circle"></div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer container">
                <div className="footer-content">
                    <p className="text-muted">
                        © 2026 Sui Arisan | Built for Sui Hackathon
                    </p>
                    <div className="footer-links">
                        <a href="https://sui.io" target="_blank" rel="noopener noreferrer">Sui Network</a>
                        <a href="https://docs.sui.io" target="_blank" rel="noopener noreferrer">Docs</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Home
