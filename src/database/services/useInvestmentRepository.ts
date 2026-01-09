import { useSQLiteContext } from "expo-sqlite";

export function useInvestmentRepository() {
    const database = useSQLiteContext();

    async function addInvestment(
        user_id: number,
        asset_name: string,
        type: string,
        amount: number
    ) {
        return await database.runAsync(
            "INSERT INTO investments (user_id, asset_name, type, amount) VALUES (?, ?, ?, ?)",
            [user_id, asset_name, type, amount]
        );
    }

    async function getTotalInvested(user_id: number) {
        const result = await database.getFirstAsync<{ total: number }>(
            "SELECT SUM(current_value) as total FROM investments WHERE user_id = ?",
            [user_id]
        );
        return result?.total || 0;
    }

    return { addInvestment, getTotalInvested };
}
