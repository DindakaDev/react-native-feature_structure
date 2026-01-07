import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { usePeople } from '../hooks/usePeople';
import i18n from '../../../core/i18n/i18n';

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
                <Text>Loading...</Text>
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
        padding: 20,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
    },
    item: {
        flexDirection: 'row',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        alignItems: 'center',
    },
    itemContent: {
        flex: 1,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    age: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    deleteButton: {
        backgroundColor: '#ff4444',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 4,
    },
    deleteText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
