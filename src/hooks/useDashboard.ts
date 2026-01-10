import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";

export function useDashboard() {
    const database = useSQLiteContext();
    const [stats, setStats] = useState({
        balance: 0,
        income: 0,
        expenses: 0,
    });

    async function fetchSummary() {
        const totalBalance = await database.getFirstAsync<{ total: number }>(
            "SELECT SUM(balance) as total FROM accounts;"
        );

        const incomeResult = await database.getFirstAsync<{ total: number }>(
            "SELECT SUM(amount) as total FROM transactions WHERE type = 'I' AND strftime('%m', date) = strftime('%m', 'now');"
        );

        const expensesResult = await database.getFirstAsync<{ total: number }>(
            "SELECT SUM(amount) as total FROM transactions WHERE type = 'E' AND strftime('%m', date) = strftime('%m', 'now');"
        );

        setStats({
            balance: totalBalance?.total || 0,
            income: incomeResult?.total || 0,
            expenses: expensesResult?.total || 0,
        });
    }

    useEffect(() => {
        fetchSummary();
    }, []);

    return { stats, refresh: fetchSummary };

}