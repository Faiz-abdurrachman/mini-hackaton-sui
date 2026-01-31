import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCurrentAccount } from '@mysten/dapp-kit'
import { usePotInfo, useJoinPot, useDeposit, useDraw } from '../hooks'
import { formatAddress, mistToSui, POT_STATUS } from '../lib/contracts'
import './PotDetail.css'

const PotDetail = () => {
    const { id } = useParams()
    const account = useCurrentAccount()
    const { pot, isLoading, refetch } = usePotInfo(id || null)
    const { joinPot, isPending: isJoining } = useJoinPot()
    const { deposit, isPending: isDepositing } = useDeposit()
    const { drawWinner, isPending: isDrawing } = useDraw()

    const [showDepositModal, setShowDepositModal] = useState(false)
    const [showDrawModal, setShowDrawModal] = useState(false)
    const [adminCapId, setAdminCapId] = useState('')
    const [winner, setWinner] = useState<string | null>(null)

    const isAdmin = account?.address === pot?.admin
    const isMember = pot?.members?.includes(account?.address || '')
    const hasDeposited = pot?.depositsThisPeriod?.includes(account?.address || '')
    const allDeposited = pot?.depositsThisPeriod?.length === pot?.members?.length && (pot?.members?.length || 0) > 0
    const canDraw = isAdmin && allDeposited && pot?.status === POT_STATUS.DEPOSIT_PHASE

    const handleJoin = () => {
        if (!id) return
        joinPot(
            id,
            () => {
                alert('Successfully joined the pot!')
                refetch()
            },
            (error) => {
                if (error.message.includes('EAlreadyJoined')) {
                    alert('You have already joined this pot')
                } else if (error.message.includes('EPotFull')) {
                    alert('Pot is full, cannot join')
                } else {
                    alert(`Failed to join: ${error.message}`)
                }
            }
        )
    }

    const handleDeposit = () => {
        if (!id || !pot) return
        deposit(
            id,
            pot.depositAmount,
            () => {
                alert('Deposit successful!')
                setShowDepositModal(false)
                refetch()
            },
            (error) => {
                if (error.message.includes('ENotJoined')) {
                    alert('You must join the pot first')
                } else if (error.message.includes('EAlreadyDeposited')) {
                    alert('You have already deposited this period')
                } else {
                    alert(`Deposit failed: ${error.message}`)
                }
            }
        )
    }

    const handleDraw = () => {
        if (!id || !adminCapId) {
            alert('Please enter your AdminCap ID')
            return
        }
        drawWinner(
            id,
            adminCapId,
            (result) => {
                const winnerEvent = result.events?.find(
                    (e: any) => e.type.includes('WinnerDrawn')
                )
                setWinner(winnerEvent?.parsedJson?.winner || 'Winner selected!')
                refetch()
            },
            (error) => {
                if (error.message.includes('ENotAdmin')) {
                    alert('Only admin can draw winner')
                } else if (error.message.includes('ENotInDrawReadyPhase')) {
                    alert('Not all members have deposited yet')
                } else {
                    alert(`Draw failed: ${error.message}`)
                }
            }
        )
    }

    const getStatusBadge = (status: number) => {
        switch (status) {
            case POT_STATUS.DEPOSIT_PHASE:
                return <span className="status-badge status-active">Collecting</span>
            case POT_STATUS.DRAW_READY:
                return <span className="status-badge status-collecting">Ready to Draw</span>
            case POT_STATUS.COMPLETED:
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

    if (isLoading) {
        return (
            <div className="pot-detail container">
                <div className="empty-state">
                    <div className="spinner-lg"></div>
                    <p className="text-secondary">Loading pot data...</p>
                </div>
            </div>
        )
    }

    if (!pot) {
        return (
            <div className="pot-detail container">
                <div className="empty-state">
                    <h2>Pot Not Found</h2>
                    <p className="text-secondary">The pot ID may be invalid or the pot doesn't exist</p>
                    <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
                </div>
            </div>
        )
    }

    const deposited = pot.depositsThisPeriod?.length || 0
    const totalMembers = pot.members?.length || 0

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
                                <line x1="12" y1="1" x2="12" y2="23" />
                                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                            </svg>
                            Deposit: {mistToSui(pot.depositAmount)} SUI
                        </span>
                    </div>
                </div>

                <div className="pot-actions">
                    {!isMember && pot.status === POT_STATUS.DEPOSIT_PHASE && pot.members.length < pot.maxMembers && (
                        <button
                            className="btn btn-secondary"
                            onClick={handleJoin}
                            disabled={isJoining}
                        >
                            {isJoining ? 'Joining...' : 'Join Pot'}
                        </button>
                    )}
                    {isMember && !hasDeposited && pot.status === POT_STATUS.DEPOSIT_PHASE && (
                        <button
                            className="btn btn-primary"
                            onClick={() => setShowDepositModal(true)}
                        >
                            Deposit {mistToSui(pot.depositAmount)} SUI
                        </button>
                    )}
                    {isAdmin && canDraw && (
                        <button
                            className="btn btn-gold"
                            onClick={() => setShowDrawModal(true)}
                        >
                            Draw Winner
                        </button>
                    )}
                </div>
            </div>

            {/* Member Status Alert */}
            {!isMember && (
                <div className="alert alert-warning">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v4" />
                        <path d="M12 16h.01" />
                    </svg>
                    <span>You are not a member of this pot. Click "Join Pot" to participate.</span>
                </div>
            )}

            {isMember && hasDeposited && pot.status === POT_STATUS.DEPOSIT_PHASE && (
                <div className="alert alert-success">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>You have deposited for this period. Waiting for other members...</span>
                </div>
            )}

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
                        <span className="pot-stat-value">{mistToSui(pot.balance)} SUI</span>
                        <span className="pot-stat-label">Total Balance</span>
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
                        <span className="pot-stat-value">{totalMembers}/{pot.maxMembers}</span>
                        <span className="pot-stat-label">Members</span>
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
                        <span className="pot-stat-value">{pot.currentPeriod}/{pot.totalPeriods}</span>
                        <span className="pot-stat-label">Period</span>
                    </div>
                </div>
                <div className="pot-stat-card">
                    <div className="pot-stat-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="8" r="7" />
                            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                        </svg>
                    </div>
                    <div className="pot-stat-content">
                        <span className="pot-stat-value">{pot.winners?.length || 0}</span>
                        <span className="pot-stat-label">Winners</span>
                    </div>
                </div>
            </div>

            {/* Progress */}
            <div className="round-progress">
                <div className="progress-header">
                    <h3>Period {pot.currentPeriod} Progress</h3>
                    <span className="progress-percent">{totalMembers > 0 ? Math.round((deposited / totalMembers) * 100) : 0}%</span>
                </div>
                <div className="progress-bar-lg">
                    <div
                        className="progress-fill-lg"
                        style={{ width: `${totalMembers > 0 ? (deposited / totalMembers) * 100 : 0}%` }}
                    />
                </div>
                <p className="progress-info">
                    {deposited} of {totalMembers} members have deposited
                </p>
            </div>

            {/* Members */}
            <div className="members-section">
                <h3>Members ({totalMembers})</h3>
                <div className="members-grid">
                    {pot.members?.map((member, index) => {
                        const isWinner = pot.winners?.includes(member)
                        const memberDeposited = pot.depositsThisPeriod?.includes(member)

                        return (
                            <div
                                key={index}
                                className={`member-card ${isWinner ? 'winner' : ''} ${memberDeposited ? 'deposited' : 'pending'}`}
                            >
                                <div className="member-status-icon">
                                    {isWinner ? (
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="8" r="7" />
                                            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                        </svg>
                                    ) : memberDeposited ? (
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
                                    <span className="member-address">{formatAddress(member)}</span>
                                    <span className={`member-badge ${isWinner ? 'winner-badge' : memberDeposited ? 'deposited-badge' : 'pending-badge'}`}>
                                        {isWinner ? 'Winner' : memberDeposited ? 'Deposited' : 'Pending'}
                                    </span>
                                </div>
                                {member === pot.admin && (
                                    <span className="admin-indicator">Admin</span>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Winners History */}
            {pot.winners && pot.winners.length > 0 && (
                <div className="history-section">
                    <h3>Past Winners</h3>
                    <div className="history-list">
                        {pot.winners.map((winner, index) => (
                            <div key={index} className="history-item">
                                <div className="history-round">Period {index + 1}</div>
                                <div className="history-winner">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="8" r="7" />
                                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                    </svg>
                                    <span className="winner-address">{formatAddress(winner)}</span>
                                </div>
                                <div className="history-amount">{mistToSui(pot.depositAmount * pot.maxMembers)} SUI</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Pot ID */}
            <div className="pot-id-section">
                <h3>Pot ID (Share with members)</h3>
                <code className="pot-id-code">{id}</code>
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
                                <span className="deposit-value">{mistToSui(pot.depositAmount)}</span>
                                <span className="deposit-currency">SUI</span>
                            </div>
                            <p className="deposit-desc">
                                This amount will be deposited to the arisan pot
                            </p>
                            <div className="deposit-info">
                                <div className="info-row">
                                    <span>Pot</span>
                                    <span>{pot.name}</span>
                                </div>
                                <div className="info-row">
                                    <span>Period</span>
                                    <span>{pot.currentPeriod}</span>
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
                                {isDepositing ? 'Processing...' : 'Confirm Deposit'}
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
                                            <p className="draw-text">Selecting winner...</p>
                                            <p className="draw-subtext">Using Sui native randomness</p>
                                        </div>
                                    ) : (
                                        <div className="draw-ready">
                                            <div className="input-group">
                                                <label>AdminCap Object ID</label>
                                                <input
                                                    type="text"
                                                    className="input"
                                                    placeholder="0x..."
                                                    value={adminCapId}
                                                    onChange={(e) => setAdminCapId(e.target.value)}
                                                />
                                                <p className="input-hint">You received this when creating the pot</p>
                                            </div>
                                            <p className="draw-ready-text">All members have deposited!</p>
                                            <p className="draw-ready-subtext">Click below to randomly select a winner</p>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="winner-announcement">
                                    <div className="winner-trophy">
                                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <circle cx="12" cy="8" r="7" />
                                            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                        </svg>
                                    </div>
                                    <h2 className="winner-title">Congratulations!</h2>
                                    <p className="winner-address">{typeof winner === 'string' ? formatAddress(winner) : 'Winner Selected'}</p>
                                    <p className="winner-amount">{mistToSui(pot.balance)} SUI</p>
                                    <p className="winner-note">Funds transferred automatically</p>
                                </div>
                            )}
                        </div>
                        {!winner && !isDrawing && (
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowDrawModal(false)}>
                                    Cancel
                                </button>
                                <button className="btn btn-gold" onClick={handleDraw} disabled={!adminCapId}>
                                    Draw Now
                                </button>
                            </div>
                        )}
                        {winner && (
                            <div className="modal-footer">
                                <button className="btn btn-primary" onClick={() => { setShowDrawModal(false); setWinner(null); }}>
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
