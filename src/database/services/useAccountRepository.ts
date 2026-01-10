import { useSQLiteContext } from "expo-sqlite";

export function useAccountRepository() {
    const database = useSQLiteContext();

    async function getAccounts(userId: number) {
        return await database.getAllAsync<any>(
            "SELECT * FROM accounts WHERE user_id = ?",
            [userId]
        );
    }

    async function updateBalance(accountId: number, newBalance: number) {
        return await database.runAsync(
            "UPDATE accounts SET balance = ? WHERE id = ?",
            [newBalance, accountId]
        );
    }

    return { getAccounts, updateBalance };
}
