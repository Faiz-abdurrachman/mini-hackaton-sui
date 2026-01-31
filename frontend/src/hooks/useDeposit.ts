import { useSignAndExecuteTransaction, useSuiClient } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import { SUI_PACKAGE_ID, ARISAN_MODULE } from '../lib/contracts';

export function useDeposit() {
    const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction();
    const suiClient = useSuiClient();

    /**
     * Deposit SUI to pot (V2)
     * @param potId - The pot object ID
     * @param amount - Amount in MIST (must match pot's deposit_amount exactly)
     * @param onSuccess - Callback on success
     * @param onError - Callback on error
     */
    const deposit = async (
        potId: string,
        amount: number,
        onSuccess?: (result: any) => void,
        onError?: (error: Error) => void
    ) => {
        const tx = new Transaction();

        // Split exact amount from gas coin
        const [coin] = tx.splitCoins(tx.gas, [tx.pure.u64(amount)]);

        tx.moveCall({
            target: `${SUI_PACKAGE_ID}::${ARISAN_MODULE}::deposit`,
            arguments: [
                tx.object(potId),
                coin,
            ],
        });

        signAndExecute(
            { transaction: tx },
            {
                onSuccess: (result) => {
                    console.log('✅ Deposit successful:', result);
                    onSuccess?.(result);
                },
                onError: (error) => {
                    console.error('❌ Deposit failed:', error);
                    onError?.(error);
                },
            }
        );
    };

    return { deposit, isPending };
}
