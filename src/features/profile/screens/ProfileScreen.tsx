import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useAuthStore } from '../../../store/useAuthStore';
import i18n from '../../../core/i18n/i18n';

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
                    color="#FF3B30"
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    logoutContainer: {
        marginTop: 40,
        width: '100%',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        marginTop: 20,
    },
    infoContainer: {
        width: '100%',
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
        padding: 20,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#555',
    },
    value: {
        fontSize: 16,
        color: '#333',
    }
});
