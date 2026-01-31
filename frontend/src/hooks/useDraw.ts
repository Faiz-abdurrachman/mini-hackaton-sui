import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { Transaction } from '@mysten/sui/transactions';
import { SUI_PACKAGE_ID, ARISAN_MODULE } from '../lib/contracts';

// Sui Random object ID (system object for randomness)
const SUI_RANDOM_OBJECT = '0x8';

export function useDraw() {
    const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction();

    /**
     * Draw winner for current period (Admin only)
     * @param potId - The pot object ID
     * @param adminCapId - Admin capability object ID (received when creating pot)
     * @param onSuccess - Callback on success
     * @param onError - Callback on error
     */
    const drawWinner = (
        potId: string,
        adminCapId: string,
        onSuccess?: (result: any) => void,
        onError?: (error: Error) => void
    ) => {
        const tx = new Transaction();

        tx.moveCall({
            target: `${SUI_PACKAGE_ID}::${ARISAN_MODULE}::draw_winner`,
            arguments: [
                tx.object(potId),
                tx.object(adminCapId),
                tx.object(SUI_RANDOM_OBJECT),
            ],
        });

        signAndExecute(
            { transaction: tx },
            {
                onSuccess: (result) => {
                    console.log('✅ Winner drawn:', result);
                    // Extract winner from events if available
                    const winnerEvent = result.events?.find(
                        (e: any) => e.type.includes('WinnerDrawn')
                    );
                    if (winnerEvent?.parsedJson?.winner) {
                        console.log('Winner:', winnerEvent.parsedJson.winner);
                    }
                    onSuccess?.(result);
                },
                onError: (error) => {
                    console.error('❌ Draw failed:', error);
                    onError?.(error);
                },
            }
        );
    };

    return { drawWinner, isPending };
}
