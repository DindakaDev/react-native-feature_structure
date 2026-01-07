import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { PeopleScreen } from './PeopleScreen';
import { usePeople } from '../hooks/usePeople';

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

                <TextInput
                    style={styles.input}
                    placeholder="Name"
                    value={name}
                    onChangeText={setName}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Age"
                    value={age}
                    onChangeText={setAge}
                    keyboardType="numeric"
                />

                {isAdding ? (
                    <ActivityIndicator size="large" color="#0000ff" />
                ) : (
                    <Button title="Save to DB" onPress={handleRegister} />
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
        padding: 20,
        backgroundColor: '#fff',
    },
    form: {
        marginBottom: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#ccc',
        paddingTop: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
});
