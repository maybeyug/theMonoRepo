import {router,authenticatedProcedure} from "../../trpc";
import { generatePath } from "../../utils/path-generator";
import { createFormInputModel, createFormOutputModel,listFormsOutputModel, createFieldInputModel, createFieldOutputModel, updateFieldInputModel, updateFieldOutputModel, deleteFieldOutputModel, getFieldInputModel, getFieldOutputModel } from "./model";
import {fieldService, formService} from '../../services'
import {z} from 'zod'
import { deleteFieldInput } from "@repo/services/form-field/model";


const TAGS = ["Form"]
const getPath = generatePath("/form")

export const formRouter = router({

    createForm: authenticatedProcedure
    .meta({
        openapi: {
            method: "POST",
            path: getPath("/createForm"),
            tags:TAGS,
            protect: true
        }})
    .input(createFormInputModel)
    .output(createFormOutputModel)
    .mutation(async ({input,ctx}) => {
        const {title,description} = input

        const {id} = await formService.createForm({
            title,
            description,
            createdBy: ctx.user.id
        })

        return {id}
    }),

    listForms: authenticatedProcedure
    .meta({
        openapi:{
            method: "POST",
            path:getPath("/listForms"),
            tags: TAGS,
            protect:true
        }
    })
    .input(z.undefined())
    .output(listFormsOutputModel)
    .query(async ({ctx})=>{
        const forms = await formService.listFormsByUserId({userID:ctx.user.id})
        return forms
    }),


    createField: authenticatedProcedure.meta({
        openapi:{
            method:"POST",
            path:getPath("/createField"),
            tags:TAGS,
            protect:true,
        }
    }).input(createFieldInputModel)
    .output(createFieldOutputModel)
    .mutation(async({input,ctx})=>{
        const {formId,isRequired,label,type,description,placeholder} = input

        const {id,index,labelKey} = await fieldService.createField({
            formId,isRequired,label,type,description,placeholder
        })

        return {
            id,index,labelKey
        }
    }),

    updateField: authenticatedProcedure
    .meta({
        openapi:{
            method:"PATCH",
            path:getPath("/updateField"),
            tags:TAGS,
            protect:true
        }
    })
    .input(updateFieldInputModel)
    .output(updateFieldOutputModel)
    .mutation( async({input}) => {
        const {fieldId,isRequired,label,type,description,placeholder} = input
        const {id} = await fieldService.updateField({fieldId,isRequired,label,type,description,placeholder})

        return {id}
    }),

    deleteField: authenticatedProcedure
    .meta({
        openapi:{
            method:"DELETE",
            path:getPath("/deleteField"),
            tags:TAGS,
            protect:true
        }
    })
    .input(deleteFieldInput)
    .output(deleteFieldOutputModel)
    .mutation(async ({input})=>{
        const {fieldId} = input
        const {id} = await fieldService.deleteField({fieldId})
        return {id}
    }),

    getFields: authenticatedProcedure
    .meta({
        openapi:{
            method:"GET",
            path:getPath("/getField"),
            tags:TAGS,
            protect:true
        }
    })
    .input(getFieldInputModel)
    .output(getFieldOutputModel)
    .query( async({input})=>{
        const {formId} = input
        const fields = await fieldService.getFields({formId})
        return fields
    })


})