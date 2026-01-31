import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCurrentAccount } from '@mysten/dapp-kit'
import './Dashboard.css'

// Mock data for demo
const mockPots = [
    {
        id: '1',
        name: 'Arisan Keluarga Besar',
        members: 12,
        totalMembers: 12,
        balance: 1200,
        depositAmount: 100,
        status: 'active',
        currentRound: 3,
        totalRounds: 12,
        isAdmin: true,
        canDraw: true
    },
    {
        id: '2',
        name: 'Arisan Teman Kantor',
        members: 8,
        totalMembers: 10,
        balance: 800,
        depositAmount: 100,
        status: 'collecting',
        currentRound: 1,
        totalRounds: 10,
        isAdmin: false,
        canDraw: false
    },
    {
        id: '3',
        name: 'Arisan RT 05',
        members: 20,
        totalMembers: 20,
        balance: 2000,
        depositAmount: 100,
        status: 'completed',
        currentRound: 20,
        totalRounds: 20,
        isAdmin: false,
    }
]

const mockHistory = [
    { id: 1, potName: 'Arisan Keluarga Besar', action: 'Deposit', amount: 100, date: '2026-01-30', txHash: '0xabc...123' },
    { id: 2, potName: 'Arisan Keluarga Besar', action: 'Won', amount: 1200, date: '2026-01-15', txHash: '0xdef...456' },
    { id: 3, potName: 'Arisan Teman Kantor', action: 'Joined', amount: 0, date: '2026-01-10', txHash: '0xghi...789' },
]

const Dashboard = () => {
    const account = useCurrentAccount()
    const [activeTab, setActiveTab] = useState<'pots' | 'history'>('pots')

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
            <div className="dashboard container">
                <div className="empty-state">
                    <div className="empty-icon">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                    </div>
                    <h2>Connect Your Wallet</h2>
                    <p className="text-secondary">Please connect your Sui wallet to view your dashboard</p>
                </div>
            </div>
        )
    }

    return (
        <div className="dashboard container">
            {/* Dashboard Header */}
            <div className="dashboard-header">
                <div className="dashboard-welcome">
                    <h1>Dashboard</h1>
                    <p className="wallet-address">
                        <span className="address-label">Wallet:</span>
                        <code>{account.address.slice(0, 10)}...{account.address.slice(-8)}</code>
                    </p>
                </div>
                <Link to="/create" className="btn btn-primary">
                    Create New Pot
                </Link>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5z" />
                            <path d="M2 17l10 5 10-5" />
                            <path d="M2 12l10 5 10-5" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">3</span>
                        <span className="stat-label">Total Pots</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="1" x2="12" y2="23" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">500 SUI</span>
                        <span className="stat-label">Total Deposits</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon highlight">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="8" r="7" />
                            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <span className="stat-value highlight">1,200 SUI</span>
                        <span className="stat-label">Total Winnings</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="20" x2="18" y2="10" />
                            <line x1="12" y1="20" x2="12" y2="4" />
                            <line x1="6" y1="20" x2="6" y2="14" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">33%</span>
                        <span className="stat-label">Win Rate</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="dashboard-tabs">
                <button
                    className={`tab ${activeTab === 'pots' ? 'active' : ''}`}
                    onClick={() => setActiveTab('pots')}
                >
                    My Pots
                </button>
                <button
                    className={`tab ${activeTab === 'history' ? 'active' : ''}`}
                    onClick={() => setActiveTab('history')}
                >
                    Transaction History
                </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'pots' ? (
                <div className="pots-grid">
                    {mockPots.map((pot) => (
                        <Link to={`/pot/${pot.id}`} key={pot.id} className="pot-card">
                            <div className="pot-header">
                                <h3 className="pot-name">{pot.name}</h3>
                                {getStatusBadge(pot.status)}
                            </div>

                            <div className="pot-stats">
                                <div className="pot-stat">
                                    <span className="pot-stat-value">{pot.balance} SUI</span>
                                    <span className="pot-stat-label">Balance</span>
                                </div>
                                <div className="pot-stat">
                                    <span className="pot-stat-value">{pot.members}/{pot.totalMembers}</span>
                                    <span className="pot-stat-label">Members</span>
                                </div>
                                <div className="pot-stat">
                                    <span className="pot-stat-value">{pot.currentRound}/{pot.totalRounds}</span>
                                    <span className="pot-stat-label">Round</span>
                                </div>
                            </div>

                            <div className="pot-progress">
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${(pot.members / pot.totalMembers) * 100}%` }}
                                    />
                                </div>
                                <span className="progress-text">
                                    {Math.round((pot.members / pot.totalMembers) * 100)}% collected
                                </span>
                            </div>

                            <div className="pot-footer">
                                {pot.isAdmin && (
                                    <span className="role-badge admin">Admin</span>
                                )}
                                {pot.canDraw && (
                                    <span className="action-hint">Ready to Draw</span>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="history-table-wrapper">
                    <table className="history-table">
                        <thead>
                            <tr>
                                <th>Pot Name</th>
                                <th>Action</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Transaction</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockHistory.map((item) => (
                                <tr key={item.id}>
                                    <td className="cell-pot">{item.potName}</td>
                                    <td>
                                        <span className={`action-badge action-${item.action.toLowerCase()}`}>
                                            {item.action}
                                        </span>
                                    </td>
                                    <td className={item.action === 'Won' ? 'cell-highlight' : ''}>
                                        {item.amount > 0 ? `${item.amount} SUI` : '-'}
                                    </td>
                                    <td className="cell-muted">{item.date}</td>
                                    <td>
                                        <a href="#" className="tx-link">{item.txHash}</a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default Dashboard
