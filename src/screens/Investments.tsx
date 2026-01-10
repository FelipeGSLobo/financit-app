import { View, Text } from "react-native";
import { colors } from "../theme/colors";

export function Investments() {
    return (
        <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.text }}>Investments Screen</Text>
    </View>
    );
}