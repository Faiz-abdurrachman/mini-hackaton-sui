import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import { SUI_PACKAGE_ID, ARISAN_MODULE } from '../lib/contracts';

export function useCreatePot() {
    const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction();

    /**
     * Create a new arisan pot (V2 - Open Membership Model)
     * @param name - Pot name
     * @param maxMembers - Maximum members allowed
     * @param depositAmount - Deposit amount in MIST (1 SUI = 1,000,000,000 MIST)
     * @param totalPeriods - Number of draw cycles
     * @param onSuccess - Callback on success
     * @param onError - Callback on error
     */
    const createPot = (
        name: string,
        maxMembers: number,
        depositAmount: number,
        totalPeriods: number,
        onSuccess?: (result: any) => void,
        onError?: (error: Error) => void
    ) => {
        const tx = new Transaction();

        tx.moveCall({
            target: `${SUI_PACKAGE_ID}::${ARISAN_MODULE}::create_pot`,
            arguments: [
                tx.pure.string(name),
                tx.pure.u64(maxMembers),
                tx.pure.u64(depositAmount),
                tx.pure.u64(totalPeriods),
            ],
        });

        signAndExecute(
            { transaction: tx },
            {
                onSuccess: (result) => {
                    console.log('✅ Pot created:', result);
                    onSuccess?.(result);
                },
                onError: (error) => {
                    console.error('❌ Create pot failed:', error);
                    onError?.(error);
                },
            }
        );
    };

    return { createPot, isPending };
}
