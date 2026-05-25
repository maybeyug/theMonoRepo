import {
    pgTable,
    uuid,
    varchar,
    timestamp,
    boolean,
    text,
} from 'drizzle-orm/pg-core'
import {usersTable} from './user'
import {formTable} from './form'

export const formFields = pgTable("form_fields",{

})