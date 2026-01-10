import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    StyleSheet,
    Modal,
    View,
    Platform,
    Text,
    TouchableOpacity,
    TextInput,
    ScrollView,
} from "react-native";
import { IAccount, ICategory, ITransaction } from "../@types/database";
import { colors } from "../theme/colors";
import { currencyMask, parseCurrency } from "../utils/formatters";
import { Check, TrendingDown, TrendingUp, X } from "lucide-react-native";

interface Props {
    visible: boolean;
    onClose: () => void;
    onSave: () => void;
}

export function TransactionModal({ visible, onClose, onSave }: Props) {
    const database = useSQLiteContext();

    const [amount, setAmount] = useState("R$ 0,00");
    const [description, setDescription] = useState("");
    const [type, setType] = useState<"E" | "I">("E");
    const [selectedCategory, setSelectedCategory] = useState<number | null>(
        null
    );
    const [selectedAccount, setSelectedAccount] = useState<number | null>(null);

    const [categories, setCategories] = useState<ICategory[]>([]);
    const [accounts, setAccounts] = useState<IAccount[]>([]);
    const [isPredicting, setIsPredicting] = useState(false);

    useEffect(() => {
        if (visible) {
            loadData();
            resetForm();
        }
    }, [visible]);

    async function loadData() {
        const cats = await database.getAllAsync<ICategory>(
            "SELECT * FROM categories WHERE type = ? ORDER BY name ASC",
            [type]
        );
        const accs = await database.getAllAsync<IAccount>(
            "SELECT * FROM accounts ORDER BY name ASC"
        );
        setCategories(cats);
        setAccounts(accs);

        if (accs.length > 0 && !selectedAccount) setSelectedAccount(accs[0].id);
    }

    function resetForm() {
        setAmount("R$ 0,00");
        setDescription("");
        setType("E");
        setSelectedCategory(null);
        setSelectedAccount(null);
    }

    async function handleDescriptionChange(text: string) {
        setDescription(text);

        if (text.length >= 2) {
            setIsPredicting(true);

            try {
                const prediction = await database.getFirstAsync<ITransaction>(
                    `SELECT category_id, account_id FROM transactions WHERE description LIKE ? AND category IS NOT NULL ORDER BY date DESC LIMIT 1`,
                    [`%${text}%`]
                );

                if (prediction) {
                    setSelectedCategory(
                        prediction.category_id ? prediction.category_id : null
                    );
                    setSelectedAccount(
                        prediction.account_id ? prediction.account_id : null
                    );
                }
            } catch (e) {
                console.error("Erro ao prever categoria:", e);
            } finally {
                setIsPredicting(false);
            }
        }
    }

    async function handleSave() {
        if (!selectedAccount && !selectedAccount) {
            alert("Por favor, selecione uma conta e uma categoria.");
            return;
        }

        const finalAmount = parseCurrency(amount);

        try {
            await database.runAsync(
                `INSERT INTO transactions (user_id, account_id, category_id, amount, description, type, status) VALUES (?, ?, ?, ?, ?, ?, 'C')`,
                [
                    1,
                    selectedAccount,
                    selectedCategory,
                    finalAmount,
                    description,
                    type,
                ]
            );

            const signal = type === "I" ? 1 : -1;
            await database.runAsync(
                `UPDATE accounts SET balance = balance + ? WHERE id = ?`,
                [finalAmount * signal, selectedAccount]
            );

            onSave();
            onClose();
        } catch (e) {
            console.error("Erro ao salvar transação:", e);
        }
    }

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.overlay}
            >
                <View style={styles.container}>
                    //Header
                    <View style={styles.header}>
                        <Text style={styles.title}>Nova Transação</Text>
                        <TouchableOpacity onPress={onClose}>
                            <X color={colors.secondary} size={24} />
                        </TouchableOpacity>
                    </View>
                    //Type
                    <View style={styles.typeToggle}>
                        <TouchableOpacity
                            style={[
                                styles.typeBtn,
                                type === "E" && {
                                    backgroundColor: colors.danger + "20",
                                    borderColor: colors.danger,
                                },
                            ]}
                            onPress={() => {
                                setType("E");
                                loadData();
                            }}
                        >
                            <TrendingDown
                                color={
                                    type === "E"
                                        ? colors.danger
                                        : colors.secondary
                                }
                                size={20}
                            />
                            <Text
                                style={[
                                    styles.typeText,
                                    type === "E" && { color: colors.danger },
                                ]}
                            >
                                Despesa
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.typeBtn,
                                type === "I" && {
                                    backgroundColor: colors.success + "20",
                                    borderColor: colors.success,
                                },
                            ]}
                            onPress={() => {
                                setType("I");
                                loadData();
                            }}
                        >
                            <TrendingUp
                                color={
                                    type === "I"
                                        ? colors.success
                                        : colors.secondary
                                }
                                size={20}
                            />
                            <Text
                                style={[
                                    styles.typeText,
                                    type === "I" && { color: colors.success },
                                ]}
                            >
                                Receita
                            </Text>
                        </TouchableOpacity>
                    </View>
                    //Amount Input
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Valor</Text>
                        <TextInput
                            style={styles.inputAmount}
                            value={amount}
                            onChangeText={(t) => setAmount(currencyMask(t))}
                            keyboardType="numeric"
                            placeholderTextColor={colors.secondary}
                        />
                    </View>
                    //Description Input
                    <View style={styles.inputGroup}>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                            }}
                        >
                            <Text style={styles.label}>Descrição</Text>
                            {isPredicting && (
                                <Text
                                    style={{
                                        color: colors.primary,
                                        fontSize: 10,
                                    }}
                                >
                                    Buscando histórico...
                                </Text>
                            )}
                        </View>
                        <TextInput
                            style={styles.input}
                            value={description}
                            onChangeText={handleDescriptionChange}
                            placeholder="Ex: Almoço, Uber, Salário..."
                            placeholderTextColor={colors.secondary}
                        />
                    </View>
                    //Categories
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Categoria</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={{ marginTop: 8 }}
                        >
                            {categories.map((cat) => (
                                <TouchableOpacity
                                    key={cat.id}
                                    style={[
                                        styles.chip,
                                        selectedCategory === cat.id && {
                                            backgroundColor: colors.primary,
                                            borderColor: colors.primary,
                                        },
                                    ]}
                                    onPress={() => setSelectedCategory(cat.id)}
                                >
                                    <Text
                                        style={[
                                            styles.chipText,
                                            selectedCategory === cat.id && {
                                                color: "#FFF",
                                            },
                                        ]}
                                    >
                                        {cat.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                    //Accounts
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Conta / Cartão</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={{ marginTop: 8 }}
                        >
                            {accounts.map((acc) => (
                                <TouchableOpacity
                                    key={acc.id}
                                    style={[
                                        styles.chip,
                                        selectedAccount === acc.id && {
                                            backgroundColor: colors.surface,
                                            borderColor: colors.text,
                                        },
                                    ]}
                                    onPress={() => setSelectedAccount(acc.id)}
                                >
                                    <Text style={styles.chipText}>
                                        {acc.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                    //Save button
                    <TouchableOpacity
                        style={styles.saveBtn}
                        onPress={handleSave}
                    >
                        <Check color="#FFF" size={24} />
                        <Text style={styles.saveText}>Confirmar</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "flex-end",
    },
    container: {
        backgroundColor: colors.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: 40,
        maxHeight: "90%",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 24,
    },
    title: { color: colors.text, fontSize: 20, fontWeight: "bold" },
    typeToggle: { flexDirection: "row", gap: 12, marginBottom: 24 },
    typeBtn: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        gap: 8,
    },
    typeText: { color: colors.secondary, fontWeight: "600" },
    inputGroup: { marginBottom: 20 },
    label: { color: colors.secondary, fontSize: 14, marginBottom: 8 },
    inputAmount: { color: colors.text, fontSize: 32, fontWeight: "bold" },
    input: {
        backgroundColor: colors.surface,
        color: colors.text,
        padding: 16,
        borderRadius: 12,
        fontSize: 16,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
        marginRight: 8,
    },
    chipText: { color: colors.text, fontSize: 14 },
    saveBtn: {
        backgroundColor: colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        borderRadius: 16,
        marginTop: 12,
        gap: 8,
    },
    saveText: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
});
