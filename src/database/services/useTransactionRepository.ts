import { useSQLiteContext } from "expo-sqlite";
import { ITransaction } from "../../@types/database";

export function useTransactionRepository() {
    const database = useSQLiteContext();

    async function create(data: Omit<ITransaction, "id">) {
        const statement = await database.prepareAsync(
            "INSERT INTO transactions (user_id, account_id, category_id, installment_id amount, date, description, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        );

        try {
            const result = await statement.executeAsync([
                data.user_id,
                data.account_id,
                data.category_id,
                data.installment_id,
                data.amount,
                data.date.toISOString(),
                data.description,
                data.status,
            ]);
            return result.lastInsertRowId;
        } finally {
            await statement.finalizeAsync();
        }
    }

    async function listAll() {
        return await database.getAllAsync<ITransaction>(
            "SELECT * FROM transactions ORDER BY date DESC"
        );
    }
}
