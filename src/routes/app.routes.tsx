import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
    Home,
    LayoutDashboard,
    ArrowUpDown,
    TrendingUp,
    User,
} from "lucide-react-native";

import { colors } from "../theme/colors";
import { Dashboard } from "../screens/Dashboard";
import { Transactions } from "../screens/Transactions";
import { Investments } from "../screens/Investments";
import { Profile } from "../screens/Profile";
import { Platform } from "react-native";

const { Navigator, Screen } = createBottomTabNavigator();

export function AppRoutes() {
  return (
    <Navigator screenOptions={{ 
      headerShown: false,
      tabBarActiveTintColor: colors.primary, // Um azul moderno
      tabBarInactiveTintColor: colors.secondary,
      tabBarStyle: { 
        backgroundColor: colors.surface,
        borderTopColor: colors.border,
        height: Platform.OS === 'ios' ? 88 : 68, 
        paddingBottom: Platform.OS === 'ios' ? 30 : 10,
        paddingTop: Platform.OS === 'ios' ? 10 : 0,
      },
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '500',
      }
    }}>
      <Screen 
        name="dashboard" 
        component={Dashboard} 
        options={{
          tabBarLabel: 'Início',
          tabBarIcon: ({ color }) => <LayoutDashboard color={color} size={24} />
        }}
      />
      <Screen 
        name="transactions" 
        component={Transactions} 
        options={{
          tabBarLabel: 'Extrato',
          tabBarIcon: ({ color }: { color: string }) => <ArrowUpDown color={color} size={24} />
        }}
      />
      <Screen 
        name="investments" 
        component={Investments} 
        options={{
          tabBarLabel: 'Investir',
          tabBarIcon: ({ color }) => <TrendingUp color={color} size={24} />
        }}
      />
      <Screen 
        name="profile" 
        component={Profile} 
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color }) => <User color={color} size={24} />
        }}
      />
    </Navigator>
  );
}