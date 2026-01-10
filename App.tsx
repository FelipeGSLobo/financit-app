import { SQLiteDatabase, SQLiteProvider } from "expo-sqlite";
import { initializeDatabase } from "./src/database/initializeDatabase";
import { useAuthService } from "./src/services/authService";
import { useAuthStore } from "./src/store/useAuthStore";
import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { StatusBar } from "expo-status-bar";

import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { colors } from "./src/theme/colors";
import { seedDatabase } from "./src/database/seedDatabase";
import { AppRoutes } from "./src/routes/app.routes";

const appTheme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
    },
};

export default function App() {
    async function onInit(database: SQLiteDatabase) {
        await initializeDatabase(database);

        let userId = 0;
        const resultUser = await database.getFirstAsync<{ count: number }>(
            `SELECT COUNT(*) as count FROM users;`
        );
        if (resultUser && resultUser.count === 0) {
            console.log("Banco vazio detectado. Rodando Seed...");
            const userResult = await database.runAsync(
                `INSERT INTO users (email, password, auth_provider, name, photo) VALUES (?, ?, ?, ?, ?)`,
                ["seed@email.com", "123456", "local", "Usuário Seed", ""]
            );

            userId = userResult.lastInsertRowId!;
        }

        const resultCategory = await database.getFirstAsync<{ count: number }>(
            `SELECT COUNT(*) as count FROM categories;`
        );
        if (resultCategory && resultCategory.count === 0) {
            console.log("Banco vazio detectado. Rodando Seed...");
            await seedDatabase(database, userId); // User ID 1 fixo por enquanto
        }
    }

    return (
        <SQLiteProvider databaseName="financit.db" onInit={onInit}>
            <NavigationContainer theme={appTheme}>
                <StatusBar style="light" backgroundColor={colors.background} />
                <View style={{ flex: 1, backgroundColor: colors.background }}>
                    <AppRoutes />
                </View>
            </NavigationContainer>
        </SQLiteProvider>
    );
}

function TestRunner() {
    const authService = useAuthService();
    const authStore = useAuthStore();

    useEffect(() => {
        async function runLogicTests() {
            console.log("🚀 Iniciando testes de lógica...");

            try {
                // 1. Teste de Cadastro
                const userId = await authService.signUpLocal(
                    "Dev Teste",
                    "teste@email.com",
                    "123456",
                    null
                );
                console.log("✅ Usuário cadastrado ID:", userId);

                // 2. Teste de Login com os valores que você quer
                const user = await authService.signInLocal(
                    "teste@email.com",
                    "123456"
                );

                if (user) {
                    console.log("✅ Login bem sucedido!", user);
                    authStore.setUser(user); // Salva no Zustand
                } else {
                    console.log("❌ Falha no login: Credenciais inválidas");
                }

                // 3. Verificar se o Zustand atualizou
                console.log(
                    "🧠 Estado do Zustand (Authenticated):",
                    authStore.isAuthenticated
                );
            } catch (error) {
                console.error("🚨 Erro nos testes:", error);
            }
        }

        runLogicTests();
    }, []);

    return (
        <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
            <Text>Rodando testes no console... Olhe o terminal!</Text>
            <Text>
                Status Auth:{" "}
                {authStore.isAuthenticated ? "Logado" : "Deslogado"}
            </Text>
        </View>
    );
}
