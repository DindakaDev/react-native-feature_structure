import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { theme } from '../core/theme/colors';


const Drawer = createDrawerNavigator();

import { BottomTabNavigator } from './BottomTabNavigator';
import { CustomDrawerContent } from './components/CustomDrawerContent';
import i18n from '../core/i18n/i18n';

export const DrawerNavigator = () => {
    // const logout = useAuthStore(state => state.logout); // Logout now in CustomDrawerContent

    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: true,
                headerStyle: {
                    backgroundColor: theme.colors.background,
                },
                headerTintColor: theme.colors.text,
                drawerStyle: {
                    backgroundColor: theme.colors.background,
                    width: 240,
                },
                drawerActiveTintColor: theme.colors.primary,
                drawerInactiveTintColor: theme.colors.textSecondary,
            }}>
            <Drawer.Screen
                name="Home"
                component={BottomTabNavigator}
                options={{ title: i18n.t('navigation.peopleManager') }}
            />
            {/* We can add a custom drawer item for Logout if needed, or keeping the button in header/content */}
        </Drawer.Navigator>
    );
};
