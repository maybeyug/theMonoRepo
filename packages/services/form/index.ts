import {db} from '@repo/database'
import { createFormInput, CreateFormInputType } from './model';
import {formTable} from '@repo/database/models/form'


class FormService {

    public async createForm(payload:CreateFormInputType){
        const {title,description,createdBy} = await createFormInput.parseAsync(payload)

        const result = await db.insert(formTable).values({title,description,createdBy}).returning({
            id: formTable.id
        })

        if(!result || result.length===0 || !result[0]?.id){
            throw new Error('Something went wrong while creating the form')
        }

        return {id: result[0]?.id}

    }

}

export default FormService