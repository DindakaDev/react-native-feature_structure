import { useState } from 'react'
import { Alert } from 'react-native'
import { peopleService } from '../services/peopleService'

export const useAddPerson = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const addPerson = async (name: string, age: string) => {
        if (!name || !age) {
            Alert.alert('Error', 'Please fill exactly all fields')
            return false
        }

        const ageNumber = parseInt(age, 10)
        if (isNaN(ageNumber)) {
            Alert.alert('Error', 'Age must be a number')
            return false
        }

        try {
            setIsSubmitting(true)
            await peopleService.addPerson({ name, age: ageNumber })
            return true
        } catch (error: any) {
            Alert.alert('Error', 'Failed to add person')
            console.error(error)
            return false
        } finally {
            setIsSubmitting(false)
        }
    }

    return { addPerson, isSubmitting }
}
