import {z} from 'zod'

export const createFormInputModel = z.object({
    title: z.string().describe("Title of the form"),
    description:z.string().max(300).describe("Description of the form"),
})

export const createFormOutputModel = z.object({
    id:z.string().describe("id of the form created")
})