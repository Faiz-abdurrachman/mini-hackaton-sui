// V2 Smart Contract Configuration
// Package deployed on Sui Testnet

export const SUI_PACKAGE_ID = '0x1469fc48582a1b211da6a4ef007004956315013dcd285edb51dc3f15a5f55d36';
export const ARISAN_MODULE = 'arisan';
export const NETWORK = 'testnet';

// Pot Status Constants (from smart contract)
export const POT_STATUS = {
    DEPOSIT_PHASE: 0,
    DRAW_READY: 1,
    COMPLETED: 2,
} as const;

// Helper: Convert SUI to MIST (1 SUI = 1 billion MIST)
export const suiToMist = (sui: number): number => sui * 1_000_000_000;
export const mistToSui = (mist: number): number => mist / 1_000_000_000;

// Format address for display
export const formatAddress = (addr: string): string =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;
