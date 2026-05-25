import {z} from 'zod'

const fieldTypeEnum = z.enum(['TEXT','NUMBER','EMAIL','YES_NO','PASSWORD'])


export const createFieldInput = z.object({
    label:z.string().max(100).describe("Label of the field"),
    description: z.string().optional().nullable().describe("Description of the field"),
    placeholder:z.string().optional().nullable().describe("Placeholder text for the field"),
    isRequired:z.boolean().optional().default(false).describe("Is this field required?"),
    type: fieldTypeEnum.describe("Type of the field"),
    formId: z.string().uuid().describe("UUID of the form element")
})

export type CreateFieldInputType = z.infer<typeof createFieldInput>

export const updateFieldInput = z.object({
    fieldId:z.string().uuid().describe("UUID of the field to update"),
    label:z.string().max(100).describe("Updated label of the field"),
    description: z.string().optional().nullable().describe("Updated description of the field"),
    placeholder:z.string().optional().nullable().describe("Updated placeholder text for the field"),
    type: fieldTypeEnum.describe("Updated type of the field"),
    isRequired:z.boolean().optional().default(false).describe("Updated required"),
})

export type UpdateFieldInputType = z.infer<typeof updateFieldInput>

export const deleteFieldInput = z.object({
    fieldId : z.string().uuid().describe("UUID of field to delete")
})

export type DeleteFieldInputType = z.infer<typeof deleteFieldInput>

export const getFieldInput = z.object({
   formId : z.string().uuid().describe("UUID of the form to get details")
})

export type GetFieldInputType = z.infer<typeof getFieldInput>

//updateFormField
//DeleteFormField
//GetFormField