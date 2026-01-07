import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerContentScrollView, DrawerItem, DrawerContentComponentProps } from '@react-navigation/drawer';
import { useAuthStore } from '../../store/useAuthStore';
import i18n from '../../core/i18n/i18n';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../core/theme/colors';

export const CustomDrawerContent = (props: DrawerContentComponentProps) => {
    const userInfo = useAuthStore(state => state.userInfo);
    const logout = useAuthStore(state => state.logout);

    return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <DrawerContentScrollView {...props} contentContainerStyle={styles.contentContainer}>
                {/* Header: User Info */}
                <View style={styles.userInfoSection}>
                    <View style={styles.avatar}>
                        <Ionicons name="person-circle-outline" size={60} color={theme.colors.border} />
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
                        labelStyle={{ color: theme.colors.text }}
                        icon={({ color, size }) => (
                            <Ionicons name="people-outline" color={theme.colors.primary} size={size} />
                        )}
                        onPress={() => props.navigation.navigate('Home', { screen: 'People' })}
                    />
                </View>

                {/* Section: Profile */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>{i18n.t('navigation.profile')}</Text>
                    <DrawerItem
                        label={i18n.t('navigation.profile')}
                        labelStyle={{ color: theme.colors.text }}
                        icon={({ color, size }) => (
                            <Ionicons name="person-outline" color={theme.colors.primary} size={size} />
                        )}
                        onPress={() => props.navigation.navigate('Home', { screen: 'Profile' })}
                    />
                </View>
            </DrawerContentScrollView>

            {/* Footer: Logout */}
            <View style={styles.footer}>
                <TouchableOpacity onPress={logout} style={styles.logoutButton}>
                    <View style={styles.logoutContent}>
                        <Ionicons name="log-out-outline" size={24} color={theme.colors.danger} />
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
        padding: theme.spacing.l,
        borderBottomColor: theme.colors.border,
        borderBottomWidth: 1,
        marginBottom: 10,
        alignItems: 'center',
    },
    avatar: {
        marginBottom: 10,
    },
    username: {
        fontSize: theme.textVariants.header.fontSize,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    sectionContainer: {
        marginTop: 10,
        paddingHorizontal: 10,
    },
    sectionTitle: {
        fontSize: 12,
        color: theme.colors.textSecondary,
        marginLeft: 10,
        marginBottom: 5,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        padding: theme.spacing.l,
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
        color: theme.colors.danger,
        marginLeft: 10,
    },
});
