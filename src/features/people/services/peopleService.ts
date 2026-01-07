import { database, Person } from '../../../core/database';

export const peopleService = {
    addPerson: (data: { name: string; age: number }): Person => {
        return database.addPerson(data);
    },

    getAllPeople: (): Person[] => {
        return database.getAllPeople();
    },

    deletePerson: (id: string): void => {
        database.deletePerson(id);
    },
};
