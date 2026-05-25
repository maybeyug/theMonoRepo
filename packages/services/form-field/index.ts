import {db,eq,max} from '@repo/database'
import { 
    createFieldInput,
    CreateFieldInputType,
    deleteFieldInput,
    DeleteFieldInputType,
    getFieldInput,
    GetFieldInputType,
    updateFieldInput,
    UpdateFieldInputType,
} from './model';

import {formFieldsTable} from '@repo/database/models/form-field'


function toLableKey(label:string):string{
    return label.toLowerCase().trim().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')
}


class FormFieldService {

    private async getNextIndex(formId:string):Promise<string>{
        const result = await db
        .select({maxIndex: max(formFieldsTable.index)})
        .from(formFieldsTable)
        .where(eq(formFieldsTable.formId,formId))

        const current = result[0]?.maxIndex
        const next = current? parseFloat(current) + 1 : 1
        return next.toFixed(2)
    }
    
    public async createField(payload:CreateFieldInputType){
        const {
            label,
            description,
            placeholder,
            isRequired,
            formId,
            type,
        } = await createFieldInput.parseAsync(payload)

        const labelKey = toLableKey(label)
        const index = await this.getNextIndex(formId)

       const result =  await db
                .insert(formFieldsTable)
                .values({label,labelKey,description,placeholder,isRequired,index,type,formId})
                .returning({id:formFieldsTable.id})

        if(!result || result.length===0 || !result[0]?.id){
            throw new Error("Something went wrong during creating form-fields")
        }
        
        return {
            id: result[0]?.id,labelKey,index
        }

    }

    public async updateField(payload:UpdateFieldInputType){
        const {fieldId, ...updates} =await updateFieldInput.parseAsync(payload)

        const patch: Partial<typeof formFieldsTable.$inferInsert>={}
        if(updates.label !== undefined) patch.label = updates.label
        if(updates.type !== undefined) patch.type = updates.type
        if(updates.isRequired !== undefined) patch.isRequired = updates.isRequired
        if('description' in updates) patch.description = updates.description ?? null 
        if('placeholder' in updates) patch.placeholder = updates.placeholder ?? null 

        if(Object.keys(patch).length ===0) throw new Error(`No fields provided to update`)

        const result = await db
                .update(formFieldsTable)
                .set(patch)
                .where(eq(formFieldsTable.id,fieldId))
                .returning({id:formFieldsTable.id})

        if(!result || result.length===0 || !result[0]?.id){
            throw new Error(`Something went wrong while updating the fields`)
        }

        return {id:result[0]?.id}
    }

    public async deleteField(payload:DeleteFieldInputType){
        const {fieldId} = await deleteFieldInput.parseAsync(payload)

        const result = await db.delete(formFieldsTable).where(eq(formFieldsTable.id,fieldId)).returning({id: formFieldsTable.id})

        if(!result || result.length === 0 ) {
            throw new Error(`Field with id ${fieldId} deos not exist`)
        }

        return { id: result[0]?.id!}
    }

    public async getFields(payload:GetFieldInputType){
        const {formId} = await getFieldInput.parseAsync(payload)

        const result = await db.select({
            id: formFieldsTable.id,
            label:formFieldsTable.label,
            description:formFieldsTable.description,
            placeholder:formFieldsTable.placeholder,
            isRequired:formFieldsTable.isRequired,
            type: formFieldsTable.type,
            formId: formFieldsTable.formId,
            index:formFieldsTable.index,
            createdAt:formFieldsTable.createdAt,
            updatedAt:formFieldsTable.updatedAt

        }).from(formFieldsTable).where(eq(formFieldsTable.formId,formId))

        if(result.length === 0 ){
            throw new Error(`Something went wrong while fetching the form-fields`)
        }

        return result
    }
}

export default FormFieldService