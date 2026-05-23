import { trpc } from "~/trpc/client"

export const useSignup = ()=>{

    const utils = trpc.useUtils()

    const {
        mutateAsync:createUserWithEmailAndPasswordAsync, 
        mutate:createUserWithEmailAndPassword,
        error,
        failureCount,
        isError,
        isIdle,
        isSuccess,
        status
    } = 
    trpc.auth.createUserWithEmailAndPassword.useMutation({
        onSuccess: async()=>{
            // now automaticlly refersh the getme/getUser caching
             await utils.auth.getLoggedInUserInfo.invalidate()
        }
    })

    return{
        createUserWithEmailAndPassword,
        createUserWithEmailAndPasswordAsync
    }

}

export const useSignin = () =>{
    const utils = trpc.useUtils()
    const {
        mutateAsync:signInUserWithEmailAndPasswordAsync,
        mutate:signInUserWithEmailAndPassword,
        error,failureCount,isError,isIdle,isSuccess,status
    } = trpc.auth.signInUserWithEmailAndPasswordInput.useMutation({
        onSuccess: async ()=>{
            await utils.auth.getLoggedInUserInfo.invalidate()
        }
    })

    return {
        signInUserWithEmailAndPasswordAsync,
        signInUserWithEmailAndPassword
    }
}

export const useUser = () => {
    const {
        data:user, error,isFetched,isFetching,isLoading,status
    } = trpc.auth.getLoggedInUserInfo.useQuery()

    return{
        user,error,isFetched,isFetching,isLoading,status
    }
}