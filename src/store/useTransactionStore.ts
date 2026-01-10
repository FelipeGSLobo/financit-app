import { create } from "zustand";

interface TransactionState {
    transactions: any[];
    addTransaction: (transaction: any) => void;
    removeTransaction: (id: number) => void;
}

export const useTransactionStore = create<TransactionState>((set) => ({
    transactions: [],
    addTransaction: (trx) =>
        set((state) => ({
            transactions: [trx, ...state.transactions],
        })),
    removeTransaction: (id) =>
        set((state) => ({
            transactions: state.transactions.filter((trx) => trx.id !== id),
        })),
}));
