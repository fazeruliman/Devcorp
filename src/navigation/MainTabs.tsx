import React from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  createBottomTabNavigator,
  BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { spacing } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';
import { HomeScreen } from '../screens/HomeScreen';
import { InfoScreen } from '../screens/InfoScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

export type MainTabParamList = {
  Home: undefined;
  Info: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { theme } = useSettings();

  return (
    <View
      style={[
        styles.tabBar,
        {
          backgroundColor: theme.surfaceCard,
          borderTopColor: theme.outlineVariant,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const labelMap: Record<string, string> = {
          Home: 'Home',
          Info: 'Info',
          Settings: 'Settings',
        };
        const iconMap: Record<
          string,
          React.ComponentProps<typeof MaterialIcons>['name']
        > = {
          Home: 'home',
          Info: 'info',
          Settings: 'settings',
        };

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name as never);
          }
        };

        const color = isFocused ? theme.primary : theme.outline;

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={({ pressed }) => [
              styles.tab,
              pressed && { transform: [{ scale: 0.95 }] },
            ]}
          >
            <MaterialIcons
              name={iconMap[route.name] ?? 'circle'}
              size={24}
              color={color}
              style={isFocused ? { ...(options.tabBarLabelStyle as object) } : undefined}
            />
            <Text
              style={[
                styles.label,
                { color, fontWeight: isFocused ? '700' : '500' },
              ]}
            >
              {labelMap[route.name] ?? route.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function MainTabs() {
  const { theme } = useSettings();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.outline,
        tabBarStyle: { display: 'none' },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Info" component={InfoScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: spacing.tabBarHeight,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingBottom: Platform.OS === 'ios' ? 8 : 0,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
    elevation: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  label: {
    fontSize: 12,
    marginTop: 2,
  },
});