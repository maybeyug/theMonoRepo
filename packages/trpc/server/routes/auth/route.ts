import { userService } from "../../services";
import { publicProcedure, router } from "../../trpc";
import { getAuthenticationCookie, setAuthenticationCookie } from "../../utils/cookie";
import { generatePath } from "../../utils/path-generator";
import { 
   createUserWithEmailAndPasswordInputModel,
   createUserWithEmailAndPasswordOutputModel,
   signInUserWithEmailAndPasswordOutputModel,
   signInUserWithEmailAndPasswordInputModel, 
   getLoggedInUserInfoOutputModel,
   getLoggedInUserInfoInputModel
   } from "./model";

const TAGS = ["Authentication"];
const getPath = generatePath("/authentication");

export const authRouter = router({
  
  //Write some procedure of the service we just made
  // createUserWithEmailAndPassword: publicProcedure.meta().input().output().mutation()
  // meta() -> create auto docs
  // input() -> validation of input
  // output() -> validation of output
  // mutation() -> To send the data
  // query() -> To get the data on link or url

  createUserWithEmailAndPassword: publicProcedure.meta({openapi: {
    method: 'POST',
    // getPath will add /authentication in front of it.
    path: getPath('/createUserWithEmailAndPassword'), 
    tags: TAGS

  }
  })
  .input(createUserWithEmailAndPasswordInputModel)
  .output(createUserWithEmailAndPasswordOutputModel)
  .mutation(async ({input,ctx})=> {
    const {fullName,email,password} = input
    const { id, token } = await userService.createUserWithEmailAndPassword({fullName,email,password})

    setAuthenticationCookie(ctx,token)

    return {
      id
    }

  }),


  signInUserWithEmailAndPasswordInput: publicProcedure.meta({openapi:{
    method: 'POST',
    path: getPath('/signInUserWithEmailAndPassword'), 
    tags: TAGS
  }})
  .input(signInUserWithEmailAndPasswordInputModel)
  .output(signInUserWithEmailAndPasswordOutputModel)
  .mutation(async ({input,ctx})=>{
    const {email,password} = input

    const {id,token} = await userService.signInUserWithEmailAndPassword({email,password})

    setAuthenticationCookie(ctx,token)

    return {id}

  }),
  

  getLoggedInUserInfo: publicProcedure.meta({openapi:{
    method: 'POST',
    path: getPath('/signInUserWithEmailAndPassword'), 
    tags: TAGS
  }}).input(getLoggedInUserInfoInputModel).output(getLoggedInUserInfoOutputModel).query(async({ctx})=>{{
    const userToken = getAuthenticationCookie(ctx)
    if(userToken) throw new Error(`User is not logged in`)
    
    //Destructuring the user info from the token and returning it.
    const {id,email,fullName,profileImageUrl} = await userService.verifyAndDecodeUserToken(userToken)
    return{
      id,
      email,
      fullName,
      profileImageUrl
    }
  }})



});
