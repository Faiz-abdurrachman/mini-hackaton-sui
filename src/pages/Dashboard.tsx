import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCurrentAccount } from '@mysten/dapp-kit'
import { mistToSui, formatAddress } from '../lib/contracts'
import './Dashboard.css'

interface SavedPot {
    potId: string
    adminCapId: string
    name: string
    depositAmount: number
    maxMembers: number
    totalPeriods: number
    createdAt: string
}

const Dashboard = () => {
    const account = useCurrentAccount()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState<'pots' | 'search'>('pots')
    const [myPots, setMyPots] = useState<SavedPot[]>([])
    const [searchPotId, setSearchPotId] = useState('')

    // Load saved pots from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('myPots')
        if (saved) {
            try {
                setMyPots(JSON.parse(saved))
            } catch (e) {
                console.error('Failed to parse saved pots:', e)
            }
        }
    }, [])

    const handleSearchPot = () => {
        if (searchPotId.trim()) {
            navigate(`/pot/${searchPotId.trim()}`)
        }
    }

    const handleDeletePot = (potId: string) => {
        if (confirm('Remove this pot from your dashboard?')) {
            const updated = myPots.filter(p => p.potId !== potId)
            setMyPots(updated)
            localStorage.setItem('myPots', JSON.stringify(updated))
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
                        <code>{formatAddress(account.address)}</code>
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
                        <span className="stat-value">{myPots.length}</span>
                        <span className="stat-label">My Pots</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">{myPots.reduce((sum, p) => sum + p.maxMembers, 0)}</span>
                        <span className="stat-label">Max Members</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon highlight">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="1" x2="12" y2="23" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <span className="stat-value highlight">
                            {myPots.reduce((sum, p) => sum + mistToSui(p.depositAmount) * p.maxMembers, 0).toFixed(1)} SUI
                        </span>
                        <span className="stat-label">Est. Per Period</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="8" r="7" />
                            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                        </svg>
                    </div>
                    <div className="stat-info">
                        <span className="stat-value">{myPots.reduce((sum, p) => sum + p.totalPeriods, 0)}</span>
                        <span className="stat-label">Total Periods</span>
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
                    className={`tab ${activeTab === 'search' ? 'active' : ''}`}
                    onClick={() => setActiveTab('search')}
                >
                    Search / Join Pot
                </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'pots' ? (
                <div className="pots-section">
                    {myPots.length === 0 ? (
                        <div className="empty-pots">
                            <div className="empty-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                            </div>
                            <h3>No Pots Yet</h3>
                            <p className="text-secondary">Create your first arisan pot to get started</p>
                            <Link to="/create" className="btn btn-primary">
                                Create Pot
                            </Link>
                        </div>
                    ) : (
                        <div className="pots-grid">
                            {myPots.map((pot) => (
                                <div key={pot.potId} className="pot-card">
                                    <div className="pot-header">
                                        <h3 className="pot-name">{pot.name}</h3>
                                        <span className="role-badge admin">Admin</span>
                                    </div>

                                    <div className="pot-stats">
                                        <div className="pot-stat">
                                            <span className="pot-stat-value">{mistToSui(pot.depositAmount)} SUI</span>
                                            <span className="pot-stat-label">Deposit</span>
                                        </div>
                                        <div className="pot-stat">
                                            <span className="pot-stat-value">{pot.maxMembers}</span>
                                            <span className="pot-stat-label">Max Members</span>
                                        </div>
                                        <div className="pot-stat">
                                            <span className="pot-stat-value">{pot.totalPeriods}</span>
                                            <span className="pot-stat-label">Periods</span>
                                        </div>
                                    </div>

                                    <div className="pot-id-display">
                                        <span className="pot-id-label">Pot ID:</span>
                                        <code className="pot-id-value">{pot.potId.slice(0, 16)}...</code>
                                    </div>

                                    <div className="pot-actions">
                                        <Link to={`/pot/${pot.potId}`} className="btn btn-secondary btn-sm">
                                            View Details
                                        </Link>
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDeletePot(pot.potId)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="search-section">
                    <div className="search-card">
                        <h3>Search for a Pot</h3>
                        <p className="text-secondary">Enter a Pot ID to view details and join</p>

                        <div className="search-input-group">
                            <input
                                type="text"
                                className="input"
                                placeholder="Enter Pot ID (0x...)"
                                value={searchPotId}
                                onChange={(e) => setSearchPotId(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearchPot()}
                            />
                            <button
                                className="btn btn-primary"
                                onClick={handleSearchPot}
                                disabled={!searchPotId.trim()}
                            >
                                Search
                            </button>
                        </div>

                        <div className="search-info">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 16v-4" />
                                <path d="M12 8h.01" />
                            </svg>
                            <span>Ask the pot admin for the Pot ID to join their arisan</span>
                        </div>
                    </div>

                    {/* Manual Add Pot */}
                    <div className="search-card" style={{ marginTop: 'var(--spacing-lg)' }}>
                        <h3>Add Existing Pot to Dashboard</h3>
                        <p className="text-secondary">Already created a pot? Add it here manually</p>

                        <div className="manual-add-form">
                            <div className="input-group">
                                <label>Pot Name</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="e.g., Arisan Keluarga"
                                    id="manual-pot-name"
                                />
                            </div>
                            <div className="input-group">
                                <label>Pot ID *</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="0x..."
                                    id="manual-pot-id"
                                />
                            </div>
                            <div className="input-group">
                                <label>AdminCap ID (if you're admin)</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="0x... (optional)"
                                    id="manual-admincap-id"
                                />
                            </div>
                            <button
                                className="btn btn-primary"
                                onClick={() => {
                                    const name = (document.getElementById('manual-pot-name') as HTMLInputElement).value || 'My Pot'
                                    const potId = (document.getElementById('manual-pot-id') as HTMLInputElement).value
                                    const adminCapId = (document.getElementById('manual-admincap-id') as HTMLInputElement).value

                                    if (!potId.trim()) {
                                        alert('Please enter Pot ID')
                                        return
                                    }

                                    const newPot: SavedPot = {
                                        potId: potId.trim(),
                                        adminCapId: adminCapId.trim(),
                                        name: name,
                                        depositAmount: 0,
                                        maxMembers: 0,
                                        totalPeriods: 0,
                                        createdAt: new Date().toISOString()
                                    }

                                    const updated = [...myPots, newPot]
                                    setMyPots(updated)
                                    localStorage.setItem('myPots', JSON.stringify(updated))

                                    // Clear inputs
                                    const nameInput = document.getElementById('manual-pot-name') as HTMLInputElement
                                    const potInput = document.getElementById('manual-pot-id') as HTMLInputElement
                                    const adminInput = document.getElementById('manual-admincap-id') as HTMLInputElement
                                    if (nameInput) nameInput.value = ''
                                    if (potInput) potInput.value = ''
                                    if (adminInput) adminInput.value = ''

                                    setActiveTab('pots')
                                    alert('Pot added to dashboard!')
                                }}
                            >
                                Add to Dashboard
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Dashboard
