import {z} from 'zod'

// don;t import it from other place: jitni zyada validation utni zyada security

// Input Model
export const createUserWithEmailAndPasswordInputModel = z.object({
    fullName: z.string().describe('name of the user'),
    email: z.email().describe('email of the user'),
    password: z.string().describe('password of the user'),
})

// Output Model
export const createUserWithEmailAndPasswordOutputModel = z.object({
    id: z.string().describe("id of the user created")
})

export const signInUserWithEmailAndPasswordInputModel = z.object({
    email: z.email().describe('email of the user'),
    password: z.string().describe('password of the user'),
})

// Output Model
export const signInUserWithEmailAndPasswordOutputModel = z.object({
    id: z.string().describe("id of the user created")
})

export const getLoggedInUserInfoInputModel = z.undefined()

export const getLoggedInUserInfoOutputModel = z.object({
    id: z.string().describe("id of the user created"),
    email: z.email().describe('email of the user'),
    fullName: z.string().describe('name of the user'),
    profileImageUrl: z.string().describe('profile image of the user').optional().nullable(),
})
