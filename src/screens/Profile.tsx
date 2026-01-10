import { View, Text } from "react-native";
import { colors } from "../theme/colors";

export function Profile() {
    return (
        <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.text }}>Profile Screen</Text>
    </View>
    );
}