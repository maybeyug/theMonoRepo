import {z} from 'zod'

export const createFormInput = z.object({
    title: z.string().describe("Title of the form"),
    description:z.string().describe('Description of the form'),
    createdBy: z.string().uuid().describe('UUID of user creating this form')
})

export type CreateFormInputType = z.infer<typeof createFormInput>

export const listFormsByUserIdInput = z.object({
    userID: z.string().uuid().describe('UUID of the user')
})

export type ListFormsByUserIdInputType = z.infer<typeof listFormsByUserIdInput >


// Form-Fields

