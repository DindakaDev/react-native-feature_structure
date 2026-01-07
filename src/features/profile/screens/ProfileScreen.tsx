import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useAuthStore } from '../../../store/useAuthStore';
import i18n from '../../../core/i18n/i18n';
import { theme } from '../../../core/theme/colors';

export const ProfileScreen = () => {
    const userInfo = useAuthStore(state => state.userInfo);
    const logout = useAuthStore(state => state.logout);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{i18n.t('profile.title')}</Text>

            <View style={styles.infoContainer}>
                <View style={styles.infoRow}>
                    <Text style={styles.label}>{i18n.t('profile.username')}:</Text>
                    <Text style={styles.value}>{userInfo?.username || 'N/A'}</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>{i18n.t('profile.password')}:</Text>
                    <Text style={styles.value}>{userInfo?.password || '********'}</Text>
                </View>
            </View>

            <View style={styles.logoutContainer}>
                <Button
                    title={i18n.t('common.logout')}
                    onPress={logout}
                    color={theme.colors.danger}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.spacing.l,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
    },
    logoutContainer: {
        marginTop: 40,
        width: '100%',
    },
    title: {
        fontSize: theme.textVariants.header.fontSize,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: 30,
        marginTop: 20,
    },
    infoContainer: {
        width: '100%',
        backgroundColor: theme.colors.card,
        borderRadius: 10,
        padding: theme.spacing.l,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    label: {
        fontSize: theme.textVariants.body.fontSize,
        fontWeight: '600',
        color: theme.colors.textSecondary,
    },
    value: {
        fontSize: theme.textVariants.body.fontSize,
        color: theme.colors.text,
    }
});
