import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCurrentAccount } from '@mysten/dapp-kit'
import './PotDetail.css'

// Mock data
const mockPot = {
    id: '1',
    name: 'Arisan Keluarga Besar',
    description: 'Arisan bulanan keluarga besar untuk mempererat silaturahmi',
    depositAmount: 100,
    totalBalance: 1200,
    status: 'active',
    currentRound: 3,
    totalRounds: 12,
    admin: '0x1234567890abcdef1234567890abcdef12345678',
    createdAt: '2026-01-01',
    members: [
        { address: '0x1234567890abcdef1234567890abcdef12345678', hasDeposited: true, isWinner: false, round: null },
        { address: '0xabcdef1234567890abcdef1234567890abcdef12', hasDeposited: true, isWinner: true, round: 1 },
        { address: '0x567890abcdef1234567890abcdef123456789012', hasDeposited: true, isWinner: true, round: 2 },
        { address: '0x890abcdef1234567890abcdef12345678901234', hasDeposited: true, isWinner: false, round: null },
        { address: '0xcdef1234567890abcdef1234567890abcdef1234', hasDeposited: false, isWinner: false, round: null },
        { address: '0xef1234567890abcdef1234567890abcdef123456', hasDeposited: true, isWinner: false, round: null },
        { address: '0x34567890abcdef1234567890abcdef1234567890', hasDeposited: true, isWinner: false, round: null },
        { address: '0x7890abcdef1234567890abcdef123456789012ab', hasDeposited: false, isWinner: false, round: null },
        { address: '0x0abcdef1234567890abcdef1234567890abcdef1', hasDeposited: true, isWinner: false, round: null },
        { address: '0x2345678901234567890abcdef1234567890abcde', hasDeposited: true, isWinner: false, round: null },
        { address: '0x456789012345678901234567890abcdef12345678', hasDeposited: true, isWinner: false, round: null },
        { address: '0x678901234567890123456789012345678901234ab', hasDeposited: true, isWinner: false, round: null },
    ],
    history: [
        { round: 1, winner: '0xabcdef...ef12', amount: 1200, date: '2026-01-15', txHash: '0xabc...123' },
        { round: 2, winner: '0x567890...9012', amount: 1200, date: '2026-02-15', txHash: '0xdef...456' },
    ]
}

const PotDetail = () => {
    const { id } = useParams()
    const account = useCurrentAccount()
    const [showDepositModal, setShowDepositModal] = useState(false)
    const [showDrawModal, setShowDrawModal] = useState(false)
    const [isDrawing, setIsDrawing] = useState(false)
    const [winner, setWinner] = useState<string | null>(null)
    const [isDepositing, setIsDepositing] = useState(false)

    const pot = mockPot // In real app, fetch from chain using id
    const isAdmin = account?.address === pot.admin
    const deposited = pot.members.filter(m => m.hasDeposited).length
    const canDraw = deposited === pot.members.length

    const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`

    const handleDeposit = async () => {
        setIsDepositing(true)
        await new Promise(resolve => setTimeout(resolve, 2000))
        setIsDepositing(false)
        setShowDepositModal(false)
    }

    const handleDraw = async () => {
        setIsDrawing(true)

        // Simulate random selection animation
        await new Promise(resolve => setTimeout(resolve, 3000))

        // Pick random winner from eligible members
        const eligible = pot.members.filter(m => !m.isWinner)
        const randomWinner = eligible[Math.floor(Math.random() * eligible.length)]
        setWinner(randomWinner.address)
        setIsDrawing(false)
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'active':
                return <span className="status-badge status-active">Active</span>
            case 'collecting':
                return <span className="status-badge status-collecting">Collecting</span>
            case 'completed':
                return <span className="status-badge status-completed">Completed</span>
            default:
                return null
        }
    }

    if (!account) {
        return (
            <div className="pot-detail container">
                <div className="empty-state">
                    <div className="empty-icon">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                    </div>
                    <h2>Connect Your Wallet</h2>
                    <p className="text-secondary">Please connect your Sui wallet to view this pot</p>
                </div>
            </div>
        )
    }

    return (
        <div className="pot-detail container">
            {/* Breadcrumb */}
            <nav className="breadcrumb">
                <Link to="/dashboard">Dashboard</Link>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                </svg>
                <span>{pot.name}</span>
            </nav>

            {/* Header */}
            <div className="pot-detail-header">
                <div className="pot-info">
                    <div className="pot-title-row">
                        <h1>{pot.name}</h1>
                        {getStatusBadge(pot.status)}
                    </div>
                    <p className="pot-description">{pot.description}</p>
                    <div className="pot-meta">
                        <span className="meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                            Admin: {formatAddress(pot.admin)}
                        </span>
                        <span className="meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            Created: {pot.createdAt}
                        </span>
                    </div>
                </div>

                <div className="pot-actions">
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowDepositModal(true)}
                    >
                        Deposit {pot.depositAmount} SUI
                    </button>
                    {isAdmin && (
                        <button
                            className="btn btn-gold"
                            onClick={() => setShowDrawModal(true)}
                            disabled={!canDraw}
                        >
                            {canDraw ? 'Draw Winner' : 'Waiting for Deposits'}
                        </button>
                    )}
                </div>
            </div>

            {/* Stats */}
            <div className="pot-stats-grid">
                <div className="pot-stat-card">
                    <div className="pot-stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="1" x2="12" y2="23" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                    </div>
                    <div className="pot-stat-content">
                        <span className="pot-stat-value">{pot.totalBalance} SUI</span>
                        <span className="pot-stat-label">Total Pot</span>
                    </div>
                </div>
                <div className="pot-stat-card">
                    <div className="pot-stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    </div>
                    <div className="pot-stat-content">
                        <span className="pot-stat-value">{deposited}/{pot.members.length}</span>
                        <span className="pot-stat-label">Deposited</span>
                    </div>
                </div>
                <div className="pot-stat-card">
                    <div className="pot-stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="23 4 23 10 17 10" />
                            <polyline points="1 20 1 14 7 14" />
                            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                        </svg>
                    </div>
                    <div className="pot-stat-content">
                        <span className="pot-stat-value">{pot.currentRound}/{pot.totalRounds}</span>
                        <span className="pot-stat-label">Round</span>
                    </div>
                </div>
                <div className="pot-stat-card">
                    <div className="pot-stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                        </svg>
                    </div>
                    <div className="pot-stat-content">
                        <span className="pot-stat-value">{pot.depositAmount} SUI</span>
                        <span className="pot-stat-label">Per Deposit</span>
                    </div>
                </div>
            </div>

            {/* Progress */}
            <div className="round-progress">
                <div className="progress-header">
                    <h3>Round {pot.currentRound} Progress</h3>
                    <span className="progress-percent">{Math.round((deposited / pot.members.length) * 100)}%</span>
                </div>
                <div className="progress-bar-lg">
                    <div
                        className="progress-fill-lg"
                        style={{ width: `${(deposited / pot.members.length) * 100}%` }}
                    />
                </div>
                <p className="progress-info">
                    {deposited} of {pot.members.length} members have deposited
                </p>
            </div>

            {/* Members */}
            <div className="members-section">
                <h3>Members</h3>
                <div className="members-grid">
                    {pot.members.map((member, index) => (
                        <div
                            key={index}
                            className={`member-card ${member.isWinner ? 'winner' : ''} ${member.hasDeposited ? 'deposited' : 'pending'}`}
                        >
                            <div className="member-status-icon">
                                {member.isWinner ? (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="8" r="7" />
                                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                    </svg>
                                ) : member.hasDeposited ? (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                ) : (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                )}
                            </div>
                            <div className="member-info">
                                <span className="member-address">
                                    {formatAddress(member.address)}
                                </span>
                                {member.isWinner && (
                                    <span className="member-badge winner-badge">Winner R{member.round}</span>
                                )}
                                {!member.isWinner && (
                                    <span className={`member-badge ${member.hasDeposited ? 'deposited-badge' : 'pending-badge'}`}>
                                        {member.hasDeposited ? 'Deposited' : 'Pending'}
                                    </span>
                                )}
                            </div>
                            {member.address === pot.admin && (
                                <span className="admin-indicator">Admin</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* History */}
            <div className="history-section">
                <h3>Winner History</h3>
                {pot.history.length > 0 ? (
                    <div className="history-list">
                        {pot.history.map((item, index) => (
                            <div key={index} className="history-item">
                                <div className="history-round">Round {item.round}</div>
                                <div className="history-winner">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="8" r="7" />
                                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                    </svg>
                                    <span className="winner-address">{item.winner}</span>
                                </div>
                                <div className="history-amount">{item.amount} SUI</div>
                                <div className="history-date">{item.date}</div>
                                <a href="#" className="history-tx">{item.txHash}</a>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="no-history">No winners yet</p>
                )}
            </div>

            {/* Deposit Modal */}
            {showDepositModal && (
                <div className="modal-overlay" onClick={() => setShowDepositModal(false)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Deposit SUI</h2>
                            <button className="modal-close" onClick={() => setShowDepositModal(false)}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="deposit-amount">
                                <span className="deposit-value">{pot.depositAmount}</span>
                                <span className="deposit-currency">SUI</span>
                            </div>
                            <p className="deposit-desc">
                                You will send {pot.depositAmount} SUI to the arisan pot
                            </p>
                            <div className="deposit-info">
                                <div className="info-row">
                                    <span>Pot</span>
                                    <span>{pot.name}</span>
                                </div>
                                <div className="info-row">
                                    <span>Round</span>
                                    <span>{pot.currentRound}</span>
                                </div>
                                <div className="info-row">
                                    <span>Gas (est.)</span>
                                    <span>~0.01 SUI</span>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setShowDepositModal(false)}>
                                Cancel
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={handleDeposit}
                                disabled={isDepositing}
                            >
                                {isDepositing ? (
                                    <>
                                        <span className="spinner"></span>
                                        Processing...
                                    </>
                                ) : (
                                    'Confirm Deposit'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Draw Modal */}
            {showDrawModal && (
                <div className="modal-overlay" onClick={() => !isDrawing && !winner && setShowDrawModal(false)}>
                    <div className="modal draw-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Draw Winner</h2>
                            {!isDrawing && !winner && (
                                <button className="modal-close" onClick={() => setShowDrawModal(false)}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                </button>
                            )}
                        </div>
                        <div className="modal-body">
                            {!winner ? (
                                <>
                                    {isDrawing ? (
                                        <div className="draw-animation">
                                            <div className="lottery-wheel">
                                                <div className="wheel-spinner"></div>
                                                <svg className="wheel-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <path d="M12 16v-4" />
                                                    <path d="M12 8h.01" />
                                                </svg>
                                            </div>
                                            <p className="draw-text">Selecting winner randomly...</p>
                                            <p className="draw-subtext">Using Sui native randomness</p>
                                        </div>
                                    ) : (
                                        <div className="draw-ready">
                                            <div className="draw-icon">
                                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                                    <path d="M7 15h0M12 15h0M17 15h0M7 10h0M12 10h0M17 10h0" />
                                                </svg>
                                            </div>
                                            <p className="draw-ready-text">All members have deposited!</p>
                                            <p className="draw-ready-subtext">Click the button below to randomly select a winner</p>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="winner-announcement">
                                    <div className="winner-confetti">
                                        {[...Array(20)].map((_, i) => (
                                            <div key={i} className="confetti-piece" style={{
                                                left: `${Math.random() * 100}%`,
                                                animationDelay: `${Math.random() * 2}s`,
                                                backgroundColor: ['#FFD700', '#4DA2FF', '#00D9FF', '#10B981'][Math.floor(Math.random() * 4)]
                                            }} />
                                        ))}
                                    </div>
                                    <div className="winner-trophy">
                                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <circle cx="12" cy="8" r="7" />
                                            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                        </svg>
                                    </div>
                                    <h2 className="winner-title">Congratulations!</h2>
                                    <p className="winner-address">{formatAddress(winner)}</p>
                                    <p className="winner-amount">{pot.totalBalance} SUI</p>
                                    <p className="winner-note">Funds will be transferred automatically</p>
                                </div>
                            )}
                        </div>
                        {!winner && !isDrawing && (
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowDrawModal(false)}>
                                    Cancel
                                </button>
                                <button className="btn btn-gold" onClick={handleDraw}>
                                    Draw Now
                                </button>
                            </div>
                        )}
                        {winner && (
                            <div className="modal-footer">
                                <button className="btn btn-primary" onClick={() => setShowDrawModal(false)}>
                                    Close
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default PotDetail
