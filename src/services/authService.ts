import * as Crypto from "expo-crypto";
import { useSQLiteContext } from "expo-sqlite";
import { IUser } from "../@types/database";

export function useAuthService() {
    const database = useSQLiteContext();

    const hashPassword = async (password: string) => {
        return await Crypto.digestStringAsync(
            Crypto.CryptoDigestAlgorithm.SHA256,
            password
        );
    };

    const signUpLocal = async (
        email: string,
        password: string,
        name: string,
        photo: string | null
    ) => {
        const hashedPassword = await hashPassword(password);

        const result = await database.runAsync(
            "INSERT INTO users (email, password, auth_provider, name, photo) VALUES (?, ?, 'local', ?, ?)",
            [
                email,
                hashedPassword,
                name,
                photo ? photo : "./../assets/default-profile.png",
            ]
        );
        return result.lastInsertRowId;
    };

    const signInLocal = async (email: string, password: string) => {
        const hashedPassword = await hashPassword(password);

        const user = await database.getFirstAsync<IUser>(
            "SELECT id, name, email, isBiometry FROM users WHERE email = ? AND password = ? AND auth_provider = 'local'"
        );
        return user;
    };

    const signInGoogle = async (email: string, name: string, photo: string) => {
        let user = await database.getFirstAsync<IUser>(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (!user) {
            const result = await database.runAsync(
                "INSERT INTO users (name, email, photo, auth_provider) VALUES (?, ?, ?, ?)",
                [name, email, photo, "google"]
            );
            user = await database.getFirstAsync<IUser>(
                "SELECT * FROM users WHERE id = ?",
                [result.lastInsertRowId]
            );
        }
        return user;
    };

    return { signUpLocal, signInLocal, signInGoogle };
}
