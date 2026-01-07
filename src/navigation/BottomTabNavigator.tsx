import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AddPersonScreen } from '../features/people/screens/AddPersonScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import i18n from '../core/i18n/i18n';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../core/theme/colors';

const Tab = createBottomTabNavigator();

export const BottomTabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap;

                    if (route.name === 'People') {
                        iconName = focused ? 'people' : 'people-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    } else {
                        iconName = 'alert-circle'; // Fallback
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textSecondary,
                tabBarStyle: {
                    backgroundColor: theme.colors.background,
                    borderTopColor: theme.colors.border,
                }
            })}
        >
            <Tab.Screen
                name="People"
                component={AddPersonScreen}
                options={{ tabBarLabel: i18n.t('navigation.people') }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{ tabBarLabel: i18n.t('navigation.profile') }}
            />
        </Tab.Navigator>
    );
};
