import {z} from 'zod'

const fieldTypeEnum = z.enum(['TEXT','NUMBER','EMAIL','YES_NO','PASSWORD'])

export const createFormInputModel = z.object({
    title: z.string().describe("Title of the form"),
    description:z.string().max(300).describe("Description of the form"),
})

export const createFormOutputModel = z.object({
    id:z.string().describe("id of the form created")
})

export const listFormsInputModel = z.object({
    id:z.undefined()
})


export const listFormsOutputModel = z.array(
    z.object({
        id:z.string().describe("Id of the form"),
        title: z.string().describe("Title of the form"),
        description: z.string().nullable().optional().describe("Title of the form"),
        createdAt: z.date().nullable().describe("Creation timestamp"),
        updatedAt: z.date().nullable().describe("Last updation timestamp")
    })
)

// FormFields

export const createFieldInputModel = z.object({
    label:z.string().max(100).describe("Label of the field"),
    description: z.string().optional().nullable().describe("Description of the field"),
    placeholder:z.string().optional().nullable().describe("Placeholder text for the field"),
    isRequired:z.boolean().optional().default(false).describe("Is this field required?"),
    type: fieldTypeEnum.describe("Type of the field"),
    formId: z.string().uuid().describe("UUID of the form element")
})

export const createFieldOutputModel = z.object({
    id:z.string().describe("id of the field created")
})

export const updateFieldInputModel = z.object({
    fieldId:z.string().uuid().describe("UUID of the field to update"),
    label:z.string().max(100).describe("Updated label of the field"),
    description: z.string().optional().nullable().describe("Updated description of the field"),
    placeholder:z.string().optional().nullable().describe("Updated placeholder text for the field"),
    type: fieldTypeEnum.describe("Updated type of the field"),
    isRequired:z.boolean().optional().default(false).describe("Updated required"),
})

export const updateFieldOutputModel = z.object({
    id:z.string().describe("id of the field updated")
})

export const deleteFieldInputModel = z.object({
     fieldId : z.string().uuid().describe("UUID of field to delete")
})

export const deleteFieldOutputModel = z.object({
    id:z.string().describe("id of the field deleted")
})

export const getFieldInputModel = z.object({
     formId : z.string().uuid().describe("UUID of Form to fetch details")
})

export const getFieldOutputModel = z.array(
    z.object({
        id: z.string().describe("Id of the form"),
        label: z.string().max(100).describe("Label of the field"),
        description: z.string().nullable().optional().describe("Title of the form"),
        placeholder: z.string().nullable().optional().describe("Placeholder of the form"),
        isRequired:z.boolean().optional().default(false).describe("Is this required field"),
        type: fieldTypeEnum.describe("Type of the field"),
        formId: z.string().uuid().describe("UUID of the form element"),
        createdAt: z.date().nullable().describe("Creation timestamp"),
        updatedAt: z.date().nullable().describe("Last updation timestamp")
    })
)