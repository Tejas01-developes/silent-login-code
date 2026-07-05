let accesstkn:string | null=null

export const setaccess=(token:string)=>{
    return accesstkn=token
}


export const getaccess=()=>{
    return accesstkn
}

export const clearaccess=()=>{
    return accesstkn=null
}