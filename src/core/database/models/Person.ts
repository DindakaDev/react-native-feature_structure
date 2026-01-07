import { Model } from '@nozbe/watermelondb'
import { field, text } from '@nozbe/watermelondb/decorators'

export default class Person extends Model {
    static table = 'people'

    @text('name') name!: string
    @field('age') age!: number
}
