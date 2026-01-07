import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';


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
                drawerStyle: {
                    backgroundColor: '#fff',
                    width: 240,
                },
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
