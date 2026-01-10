import { useSQLiteContext } from "expo-sqlite";
import { ICategory } from "../../@types/database";

export function useCategoryRepository() {
    const database = useSQLiteContext();

    async function getByUserId(userId: number) {
        return await database.getAllAsync<ICategory>(
            "SELECT * FROM categories WHERE user_id = ? ORDER BY name ASC",
            [userId]
        );
    }
    return { getByUserId };
}