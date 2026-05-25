import {z} from 'zod'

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