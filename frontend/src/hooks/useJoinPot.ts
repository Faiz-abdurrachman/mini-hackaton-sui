import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import { SUI_PACKAGE_ID, ARISAN_MODULE } from '../lib/contracts';

export function useJoinPot() {
    const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction();

    /**
     * Join an existing arisan pot (V2 - Open Membership)
     * @param potId - The pot object ID
     * @param onSuccess - Callback on success
     * @param onError - Callback on error
     */
    const joinPot = (
        potId: string,
        onSuccess?: (result: any) => void,
        onError?: (error: Error) => void
    ) => {
        const tx = new Transaction();

        tx.moveCall({
            target: `${SUI_PACKAGE_ID}::${ARISAN_MODULE}::join_pot`,
            arguments: [
                tx.object(potId),
            ],
        });

        signAndExecute(
            { transaction: tx },
            {
                onSuccess: (result) => {
                    console.log('✅ Joined pot:', result);
                    onSuccess?.(result);
                },
                onError: (error) => {
                    console.error('❌ Join failed:', error);
                    onError?.(error);
                },
            }
        );
    };

    return { joinPot, isPending };
}
