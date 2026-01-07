import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView, DrawerItem, DrawerContentComponentProps } from '@react-navigation/drawer';
import { useAuthStore } from '../../store/useAuthStore';
import i18n from '../../core/i18n/i18n';
import { Ionicons } from '@expo/vector-icons';

export const CustomDrawerContent = (props: DrawerContentComponentProps) => {
    const userInfo = useAuthStore(state => state.userInfo);
    const logout = useAuthStore(state => state.logout);

    return (
        <View style={{ flex: 1 }}>
            <DrawerContentScrollView {...props} contentContainerStyle={styles.contentContainer}>
                {/* Header: User Info */}
                <View style={styles.userInfoSection}>
                    <View style={styles.avatar}>
                        <Ionicons name="person-circle-outline" size={60} color="#ccc" />
                    </View>
                    <Text style={styles.username}>
                        {userInfo?.username || 'Guest'}
                    </Text>
                </View>

                {/* Section: People Manager */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>{i18n.t('navigation.peopleManager')}</Text>
                    <DrawerItem
                        label={i18n.t('navigation.people')}
                        icon={({ color, size }) => (
                            <Ionicons name="people-outline" color={color} size={size} />
                        )}
                        onPress={() => props.navigation.navigate('Home', { screen: 'People' })}
                    />
                </View>

                {/* Section: Profile */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>{i18n.t('navigation.profile')}</Text>
                    <DrawerItem
                        label={i18n.t('navigation.profile')}
                        icon={({ color, size }) => (
                            <Ionicons name="person-outline" color={color} size={size} />
                        )}
                        onPress={() => props.navigation.navigate('Home', { screen: 'Profile' })}
                    />
                </View>
            </DrawerContentScrollView>

            {/* Footer: Logout */}
            <View style={styles.footer}>
                <TouchableOpacity onPress={logout} style={styles.logoutButton}>
                    <View style={styles.logoutContent}>
                        <Ionicons name="log-out-outline" size={24} color="#FF3B30" />
                        <Text style={styles.logoutText}>{i18n.t('common.logout')}</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    contentContainer: {
        flexGrow: 1,
    },
    userInfoSection: {
        padding: 20,
        borderBottomColor: '#f4f4f4',
        borderBottomWidth: 1,
        marginBottom: 10,
        alignItems: 'center', // Center align as per design intuition usually, or specifically requested? "nombre de usuario en negritas" - doesn't specify align.
    },
    avatar: {
        marginBottom: 10,
    },
    username: {
        fontSize: 18,
        fontWeight: 'bold', // Requested: "nombre de usuario en negritas"
        color: '#333',
    },
    sectionContainer: {
        marginTop: 10,
        paddingHorizontal: 10,
    },
    sectionTitle: {
        fontSize: 12,
        color: '#888',
        marginLeft: 10,
        marginBottom: 5,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: '#f4f4f4',
        padding: 20,
    },
    logoutButton: {
        paddingVertical: 10,
    },
    logoutContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoutText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF3B30',
        marginLeft: 10,
    },
});
