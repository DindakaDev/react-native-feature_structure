import { appSchema, tableSchema } from '@nozbe/watermelondb'

export default appSchema({
    version: 1,
    tables: [
        tableSchema({
            name: 'people',
            columns: [
                { name: 'name', type: 'string' },
                { name: 'age', type: 'number' },
            ],
        }),
    ],
})
