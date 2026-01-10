import { SQLiteDatabase } from "expo-sqlite";

export async function seedDatabase(database: SQLiteDatabase, userId: number) {
    const categories = [
        { name: "Dízimo", icon: "church", type: "E" },
        { name: "Faculdade", icon: "graduation-cap", type: "E" },
        { name: "Dívida", icon: "alert-circle", type: "E" },
        { name: "Saúde", icon: "heart", type: "E" },
        { name: "Cartão", icon: "credit-card", type: "E" },
        { name: "Investimento", icon: "trending-up", type: "I" },
        { name: "Salário", icon: "wallet", type: "I" },
        { name: "Renda Extra", icon: "suitcase", type: "I" },
    ];

    for (const category of categories) {
        await database.runAsync(
            "INSERT INTO categories (user_id, name, icon, type) VALUES (?, ?, ?, ?)",
            [userId, category.name, category.icon, category.type]
        );
    }

    const accounts = [
        { name: "Conta Corrente", type: "checking", balance: 0 },
        { name: "Dinheiro", type: "cash", balance: 0 },
        { name: "Poupança", type: "savings", balance: 0 },
        { name: "Cartão de Crédito", type: "credit_card", balance: 0 },
    ];

    for (const account of accounts) {
        await database.runAsync(
            "INSERT INTO accounts (user_id, name, type, balance) VALUES (?, ?, ?, ?)",
            [userId, account.name, account.type, account.balance]
        );
    }

    console.log("✅ Database seeded with initial data.");
}
