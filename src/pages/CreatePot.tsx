import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCurrentAccount } from '@mysten/dapp-kit'
import { useCreatePot } from '../hooks/useCreatePot'
import { suiToMist } from '../lib/contracts'
import './CreatePot.css'

const CreatePot = () => {
    const navigate = useNavigate()
    const account = useCurrentAccount()
    const { createPot, isPending } = useCreatePot()

    const [formData, setFormData] = useState({
        name: '',
        depositAmount: '1', // In SUI
        maxMembers: '5',
        totalPeriods: '3',
        description: ''
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.name || !formData.maxMembers || !formData.depositAmount || !formData.totalPeriods) {
            alert('Please fill in all required fields')
            return
        }

        const maxMembers = parseInt(formData.maxMembers)
        const totalPeriods = parseInt(formData.totalPeriods)
        const depositAmountMist = suiToMist(parseFloat(formData.depositAmount))

        if (maxMembers < 2 || maxMembers > 100) {
            alert('Max members must be between 2-100')
            return
        }

        if (totalPeriods < 1 || totalPeriods > 52) {
            alert('Total periods must be between 1-52')
            return
        }

        createPot(
            formData.name,
            maxMembers,
            depositAmountMist,
            totalPeriods,
            (result) => {
                console.log('Transaction result:', result)

                // Find created Pot object (the one with balance field or Pot in type)
                const createdObjects = result.objectChanges?.filter(
                    (change: any) => change.type === 'created'
                ) || []

                console.log('Created objects:', createdObjects)

                // Pot object is the shared one, AdminCap is owned
                const potObject = createdObjects.find(
                    (obj: any) => obj.objectType?.includes('Pot') && !obj.objectType?.includes('AdminCap')
                )
                const adminCapObject = createdObjects.find(
                    (obj: any) => obj.objectType?.includes('AdminCap')
                )

                const potId = potObject?.objectId
                const adminCapId = adminCapObject?.objectId

                if (potId) {
                    // Store pot info in localStorage for Dashboard
                    const myPots = JSON.parse(localStorage.getItem('myPots') || '[]')
                    myPots.push({
                        potId,
                        adminCapId,
                        name: formData.name,
                        depositAmount: depositAmountMist,
                        maxMembers,
                        totalPeriods,
                        createdAt: new Date().toISOString()
                    })
                    localStorage.setItem('myPots', JSON.stringify(myPots))

                    alert(`Pot created successfully!\n\nPot ID:\n${potId}\n\nAdminCap ID:\n${adminCapId}\n\nSAVE THESE! Share Pot ID with members.`)
                } else {
                    alert(`Pot created! Check console for details.\n\nTransaction: ${result.digest}`)
                }

                navigate('/dashboard')
            },
            (error) => {
                alert(`Failed to create pot: ${error.message}`)
            }
        )
    }

    if (!account) {
        return (
            <div className="create-pot container">
                <div className="empty-state">
                    <div className="empty-icon">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                    </div>
                    <h2>Connect Your Wallet</h2>
                    <p className="text-secondary">Please connect your Sui wallet to create a pot</p>
                </div>
            </div>
        )
    }

    return (
        <div className="create-pot container">
            <div className="create-pot-header">
                <h1>Create New Arisan Pot</h1>
                <p className="text-secondary">
                    V2 Open Membership - Members can join themselves after you create the pot
                </p>
            </div>

            <form onSubmit={handleSubmit} className="create-pot-form">
                <div className="form-section">
                    <div className="section-header">
                        <div className="section-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                        </div>
                        <h3>Pot Information</h3>
                    </div>

                    <div className="input-group">
                        <label htmlFor="name">Pot Name *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="input"
                            placeholder="e.g., Arisan Keluarga Besar"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className="input-row">
                        <div className="input-group">
                            <label htmlFor="depositAmount">Deposit Amount (SUI) *</label>
                            <input
                                type="number"
                                id="depositAmount"
                                name="depositAmount"
                                className="input"
                                placeholder="1"
                                min="0.1"
                                step="0.1"
                                value={formData.depositAmount}
                                onChange={handleInputChange}
                                required
                            />
                            <p className="input-hint">Amount each member deposits per period</p>
                        </div>

                        <div className="input-group">
                            <label htmlFor="maxMembers">Max Members *</label>
                            <input
                                type="number"
                                id="maxMembers"
                                name="maxMembers"
                                className="input"
                                placeholder="5"
                                min="2"
                                max="100"
                                value={formData.maxMembers}
                                onChange={handleInputChange}
                                required
                            />
                            <p className="input-hint">Maximum participants (2-100)</p>
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="totalPeriods">Total Periods/Cycles *</label>
                        <input
                            type="number"
                            id="totalPeriods"
                            name="totalPeriods"
                            className="input"
                            placeholder="3"
                            min="1"
                            max="52"
                            value={formData.totalPeriods}
                            onChange={handleInputChange}
                            required
                        />
                        <p className="input-hint">Number of draw rounds (1-52). Each period has one winner.</p>
                    </div>

                    <div className="input-group">
                        <label htmlFor="description">Description (Optional)</label>
                        <textarea
                            id="description"
                            name="description"
                            className="input textarea"
                            placeholder="Brief description about this arisan pot..."
                            rows={3}
                            value={formData.description}
                            onChange={handleInputChange}
                        />
                    </div>
                </div>

                <div className="form-section info-section">
                    <div className="section-header">
                        <div className="section-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 16v-4" />
                                <path d="M12 8h.01" />
                            </svg>
                        </div>
                        <h3>How V2 Works</h3>
                    </div>
                    <ul className="info-list">
                        <li>You create the pot with settings above</li>
                        <li>Share the Pot ID with potential members</li>
                        <li>Members click "Join" to become participants</li>
                        <li>Each period, all members deposit the set amount</li>
                        <li>You (admin) trigger the draw when all deposits are in</li>
                        <li>Random winner receives the total pot for that period</li>
                    </ul>
                </div>

                <div className="form-section summary-section">
                    <div className="section-header">
                        <div className="section-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="20" x2="18" y2="10" />
                                <line x1="12" y1="20" x2="12" y2="4" />
                                <line x1="6" y1="20" x2="6" y2="14" />
                            </svg>
                        </div>
                        <h3>Summary</h3>
                    </div>

                    <div className="summary-grid">
                        <div className="summary-item">
                            <span className="summary-label">Pot per Period</span>
                            <span className="summary-value">
                                {formData.depositAmount && formData.maxMembers
                                    ? `${(parseFloat(formData.depositAmount) * parseInt(formData.maxMembers)).toFixed(2)} SUI`
                                    : '-'}
                            </span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Max Members</span>
                            <span className="summary-value">{formData.maxMembers || '-'}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Total Periods</span>
                            <span className="summary-value">{formData.totalPeriods || '-'}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Est. Gas Fee</span>
                            <span className="summary-value">~0.01 SUI</span>
                        </div>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary btn-lg"
                        disabled={isPending}
                    >
                        {isPending ? (
                            <>
                                <span className="spinner"></span>
                                Creating Pot...
                            </>
                        ) : (
                            'Create Arisan Pot'
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CreatePot
