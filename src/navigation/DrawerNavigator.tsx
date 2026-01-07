import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { AddPersonScreen } from '../features/people/screens/AddPersonScreen';
import { useAuthStore } from '../store/useAuthStore';
import { Button, View, Text } from 'react-native';

const Drawer = createDrawerNavigator();

const LogoutComponent = () => {
    const logout = useAuthStore(state => state.logout);
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Logging out...</Text>
            <Button title="Confirm Logout" onPress={logout} />
        </View>
    )
}

export const DrawerNavigator = () => {
    const logout = useAuthStore(state => state.logout);

    return (
        <Drawer.Navigator screenOptions={{
            headerRight: () => (
                <Button title="Logout" onPress={logout} color="#FF3B30" />
            )
        }}>
            <Drawer.Screen
                name="People"
                component={AddPersonScreen}
                options={{ title: 'People Manager' }}
            />
            {/* 
        In strict navigation terms, a button in drawer content is better for logout,
        but adding a dummy screen is a quick way to show it in the list for this demo.
      */}
        </Drawer.Navigator>
    );
};
