import { useSuiClientQuery } from '@mysten/dapp-kit';
import { POT_STATUS } from '../lib/contracts';

export interface PotData {
    id: string;
    name: string;
    admin: string;
    maxMembers: number;
    depositAmount: number;
    totalPeriods: number;
    currentPeriod: number;
    balance: number;
    status: number;
    members: string[];
    depositsThisPeriod: string[];
    winners: string[];
}

export function usePotInfo(potId: string | null) {
    const { data, isLoading, error, refetch } = useSuiClientQuery(
        'getObject',
        {
            id: potId || '',
            options: {
                showContent: true,
            },
        },
        {
            enabled: !!potId,
        }
    );

    // Parse pot data from response
    let potData: PotData | null = null;

    if (data?.data?.content?.dataType === 'moveObject') {
        const fields = (data.data.content as any).fields;
        if (fields) {
            potData = {
                id: potId || '',
                name: fields.name || '',
                admin: fields.admin || '',
                maxMembers: Number(fields.max_members || 0),
                depositAmount: Number(fields.deposit_amount || 0),
                totalPeriods: Number(fields.total_periods || 0),
                currentPeriod: Number(fields.current_period || 0),
                balance: Number(fields.balance || 0),
                status: Number(fields.status || 0),
                members: fields.members || [],
                depositsThisPeriod: fields.deposits_this_period || [],
                winners: fields.winners || [],
            };
        }
    }

    const getStatusText = (status: number) => {
        switch (status) {
            case POT_STATUS.DEPOSIT_PHASE:
                return 'Collecting Deposits';
            case POT_STATUS.DRAW_READY:
                return 'Ready to Draw';
            case POT_STATUS.COMPLETED:
                return 'Completed';
            default:
                return 'Unknown';
        }
    };

    return {
        pot: potData,
        isLoading,
        error,
        refetch,
        getStatusText,
    };
}
