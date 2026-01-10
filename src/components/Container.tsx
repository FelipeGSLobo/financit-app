import { SafeAreaView, StatusBar, View, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export function Container({ children }: { children: React.ReactNode }) {
    return (
        <View style={styles.container}>
            <StatusBar
                barStyle="light-content"
                backgroundColor={colors.background}
            />
            <SafeAreaView style={{ flex: 1 }}>
                <View style={styles.content}>{children}</View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
});
