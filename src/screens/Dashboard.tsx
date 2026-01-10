import React from "react";
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
} from "react-native";
import { colors } from "../theme/colors";
import { useDashboard } from "../hooks/useDashboard";
import { ArrowUpCircle, Plus, Scroll } from "lucide-react-native";
import { formatCurrency } from "../utils/formatters";
import { TransactionModal } from "../components/TransactionModal";

export function Dashboard() {
    const { stats, refresh } = useDashboard();
    const [isModalVisible, setModalVisible] = React.useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                //Header
                <View style={styles.header}>
                    <Text style={styles.label}>Saldo Atual</Text>
                    <Text style={styles.balance}>
                        {formatCurrency(stats.balance)}
                    </Text>
                </View>
                //Resumo Mensal
                <View style={styles.row}>
                    <View style={[styles.card, { flex: 1, marginRight: 8 }]}>
                        <ArrowUpCircle color={colors.success} size={24} />
                        <Text style={styles.cardLabel}>Entradas</Text>
                        <Text style={styles.cardValue}>
                            {formatCurrency(stats.income)}
                        </Text>
                    </View>

                    <View style={[styles.card, { flex: 1, marginLeft: 8 }]}>
                        <Scroll color={colors.danger} size={24} />
                        <Text style={styles.cardLabel}>Saídas</Text>
                        <Text style={styles.cardValue}>
                            {formatCurrency(stats.expenses)}
                        </Text>
                    </View>
                </View>
                //Categorias Principais
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        Gastos por Categoria
                    </Text>
                    <TouchableOpacity style={styles.categoryItem}>
                        <View style={styles.categoryInfo}>
                            <Text style={styles.categoryName}>Dízimo</Text>
                            <Text style={styles.categoryAmount}>
                                {formatCurrency(100)}
                            </Text>
                        </View>
                        <View style={styles.progressBarBg}>
                            <View
                                style={[
                                    styles.progressBarFill,
                                    {
                                        width: "40%",
                                        backgroundColor: colors.primary,
                                    },
                                ]}
                            />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.categoryItem}>
                        <View style={styles.categoryInfo}>
                            <Text style={styles.categoryName}>Faculdade</Text>
                            <Text style={styles.categoryAmount}>
                                {formatCurrency(461.69)}
                            </Text>
                        </View>
                        <View style={styles.progressBarBg}>
                            <View
                                style={[
                                    styles.progressBarFill,
                                    {
                                        width: "80%",
                                        backgroundColor: colors.danger,
                                    },
                                ]}
                            />
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <TouchableOpacity style={styles.fab}>
                <Plus
                    color={colors.text}
                    size={32}
                    onPress={() => setModalVisible(true)}
                />
            </TouchableOpacity>
            <TransactionModal
                visible={isModalVisible}
                onClose={() => setModalVisible(false)}
                onSave={() => {
                  const { refresh } = useDashboard();
                  refresh();
                  setModalVisible(false);
                }}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: 20 },
    header: { marginBottom: 32, marginTop: 20 },
    label: { color: colors.secondary, fontSize: 16 },
    balance: {
        color: colors.text,
        fontSize: 36,
        fontWeight: "bold",
        marginTop: 8,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 32,
    },
    card: {
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardLabel: { color: colors.secondary, fontSize: 12, marginTop: 8 },
    cardValue: {
        color: colors.text,
        fontSize: 16,
        fontWeight: "600",
        marginTop: 4,
    },
    section: { marginTop: 10 },
    sectionTitle: {
        color: colors.text,
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 16,
    },
    categoryItem: { marginBottom: 20 },
    categoryInfo: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    categoryName: { color: colors.text, fontSize: 14 },
    categoryAmount: { color: colors.secondary, fontSize: 14 },
    progressBarBg: {
        height: 6,
        backgroundColor: colors.border,
        borderRadius: 3,
    },
    progressBarFill: { height: 6, borderRadius: 3 },
    fab: {
        position: "absolute",
        bottom: 30,
        right: 20,
        backgroundColor: colors.primary,
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: "center",
        alignItems: "center",
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
});
