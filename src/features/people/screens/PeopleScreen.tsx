import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { usePeople } from '../hooks/usePeople';
import i18n from '../../../core/i18n/i18n';
import { theme } from '../../../core/theme/colors';

export const PeopleScreen = () => {
    const { people, isLoading, deletePerson } = usePeople();

    const handleDelete = (id: string) => {
        Alert.alert(
            i18n.t('common.warning'),
            i18n.t('people.deleteConfirmation'),
            [
                { text: i18n.t('common.cancel'), style: 'cancel' },
                {
                    text: i18n.t('common.delete'),
                    style: 'destructive',
                    onPress: () => deletePerson(id)
                }
            ]
        );
    };

    if (isLoading) {
        return (
            <View style={styles.container}>
                <Text style={{ color: theme.colors.text }}>Loading...</Text>
            </View>
        );
    }

    if (people.length === 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.emptyText}>{i18n.t('people.listTitle')} - Empty</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={people}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
                <View style={styles.item}>
                    <View style={styles.itemContent}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.age}>{item.age} years old</Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => handleDelete(item.id)}
                        style={styles.deleteButton}
                    >
                        <Text style={styles.deleteText}>{i18n.t('common.delete')}</Text>
                    </TouchableOpacity>
                </View>
            )}
        />
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing.m,
        backgroundColor: theme.colors.background,
    },
    listContent: {
        backgroundColor: theme.colors.background,
    },
    emptyText: {
        fontSize: 16,
        color: theme.colors.textSecondary,
    },
    item: {
        flexDirection: 'row',
        padding: theme.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        alignItems: 'center',
        backgroundColor: theme.colors.background,
    },
    itemContent: {
        flex: 1,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    age: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        marginTop: 4,
    },
    deleteButton: {
        backgroundColor: theme.colors.danger,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 4,
    },
    deleteText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
