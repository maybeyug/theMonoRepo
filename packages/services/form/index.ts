import {db,eq} from '@repo/database'
import { 
    createFormInput, 
    CreateFormInputType, 
    listFormsByUserIdInput, 
    ListFormsByUserIdInputType 
} from './model';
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

    public async listFormsByUserId(payload:ListFormsByUserIdInputType){
        const {userID} = await listFormsByUserIdInput.parseAsync(payload)

        const forms = await db.select({
            id:formTable.id,
            title:formTable.title,
            description:formTable.description,
            createdAt:formTable.createdAt,
            updatedAt:formTable.updatedAt,

        }).from(formTable).where(eq(formTable.createdBy,userID))

        return forms
    }

}

export default FormService