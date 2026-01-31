import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCurrentAccount } from '@mysten/dapp-kit'
import './CreatePot.css'

const CreatePot = () => {
    const navigate = useNavigate()
    const account = useCurrentAccount()

    const [formData, setFormData] = useState({
        name: '',
        depositAmount: '',
        totalMembers: '',
        description: ''
    })
    const [members, setMembers] = useState<string[]>([''])
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleMemberChange = (index: number, value: string) => {
        const newMembers = [...members]
        newMembers[index] = value
        setMembers(newMembers)
    }

    const addMember = () => {
        setMembers([...members, ''])
    }

    const removeMember = (index: number) => {
        if (members.length > 1) {
            setMembers(members.filter((_, i) => i !== index))
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate transaction
        await new Promise(resolve => setTimeout(resolve, 2000))

        // In real implementation, this would call the smart contract
        console.log('Creating pot:', { formData, members })

        setIsSubmitting(false)
        navigate('/dashboard')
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
                    Fill in the details below to create a new on-chain arisan pot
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
                        <label htmlFor="name">Pot Name</label>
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
                            <label htmlFor="depositAmount">Deposit per Period (SUI)</label>
                            <input
                                type="number"
                                id="depositAmount"
                                name="depositAmount"
                                className="input"
                                placeholder="100"
                                min="1"
                                step="0.1"
                                value={formData.depositAmount}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="totalMembers">Number of Members</label>
                            <input
                                type="number"
                                id="totalMembers"
                                name="totalMembers"
                                className="input"
                                placeholder="10"
                                min="2"
                                max="50"
                                value={formData.totalMembers}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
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

                <div className="form-section">
                    <div className="section-header">
                        <div className="section-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                        <h3>Member List</h3>
                    </div>
                    <p className="section-desc">
                        Add wallet addresses for each member. You will automatically be set as the admin.
                    </p>

                    <div className="members-list">
                        <div className="member-item admin-member">
                            <div className="member-label">
                                <span className="admin-tag">Admin (You)</span>
                            </div>
                            <input
                                type="text"
                                className="input"
                                value={account.address}
                                disabled
                            />
                        </div>

                        {members.map((member, index) => (
                            <div key={index} className="member-item">
                                <div className="member-label">
                                    <span>Member {index + 1}</span>
                                </div>
                                <div className="member-input-row">
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="0x..."
                                        value={member}
                                        onChange={(e) => handleMemberChange(index, e.target.value)}
                                    />
                                    {members.length > 1 && (
                                        <button
                                            type="button"
                                            className="btn-remove"
                                            onClick={() => removeMember(index)}
                                            aria-label="Remove member"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <line x1="18" y1="6" x2="6" y2="18" />
                                                <line x1="6" y1="6" x2="18" y2="18" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <button type="button" className="btn btn-secondary add-member-btn" onClick={addMember}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Add Member
                    </button>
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
                            <span className="summary-label">Total Pot per Period</span>
                            <span className="summary-value">
                                {formData.depositAmount && formData.totalMembers
                                    ? `${Number(formData.depositAmount) * Number(formData.totalMembers)} SUI`
                                    : '-'}
                            </span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Number of Members</span>
                            <span className="summary-value">{formData.totalMembers || '-'}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Total Rounds</span>
                            <span className="summary-value">{formData.totalMembers || '-'}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Estimated Gas Fee</span>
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
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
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
