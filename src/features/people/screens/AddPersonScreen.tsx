import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { PeopleScreen } from './PeopleScreen';
import { usePeople } from '../hooks/usePeople';
import { theme } from '../../../core/theme/colors';
import { ENV } from '../../../shared/config';

export const AddPersonScreen = () => {
    const { addPerson, isAdding } = usePeople();
    const [name, setName] = useState('');
    const [age, setAge] = useState('');

    const handleRegister = () => {
        if (!name.trim() || !age.trim()) {
            alert('Please fill in all fields');
            return;
        }

        const ageNum = parseInt(age, 10);
        if (isNaN(ageNum) || ageNum <= 0) {
            alert('Please enter a valid age');
            return;
        }

        addPerson({ name: name.trim(), age: ageNum });
        setName('');
        setAge('');
    };

    return (
        <View style={styles.container}>
            <View style={styles.form}>
                <Text style={styles.title}>Register Person (SQLite)</Text>
                <Text style={styles.title}>Environment: {ENV.apiUrl}</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Name"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={name}
                    onChangeText={setName}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Age"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={age}
                    onChangeText={setAge}
                    keyboardType="numeric"
                />

                {isAdding ? (
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                ) : (
                    <Button
                        title="Save to DB"
                        onPress={handleRegister}
                        color={theme.colors.primary}
                    />
                )}
            </View>

            <Text style={styles.subtitle}>People in DB:</Text>
            <PeopleScreen />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: theme.spacing.m,
        backgroundColor: theme.colors.background,
    },
    form: {
        marginBottom: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: theme.colors.text,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        paddingTop: 10,
        color: theme.colors.text,
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: theme.colors.border,
        padding: theme.spacing.m,
        marginBottom: 15,
        borderRadius: 5,
        color: theme.colors.text,
        backgroundColor: theme.colors.card,
    },
});
