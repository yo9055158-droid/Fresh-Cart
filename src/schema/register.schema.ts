import z from "zod" ;
 
export const registerSchema = z.object({
    name:z.string().nonempty("this field can't be empty").min(2,"min length is 2 characters"),
    email:z.email().nonempty("this field can't be empty"),
    password:z.string().min(6,"at least 6 characters").nonempty("this field can't be empty"),
    rePassword:z.string().nonempty("this field can't be empty"),
    phone:z.string().nonempty("this field can't be empty").regex(/^01[0125][0-9]{8}$/,"must be egyption number")
}).refine((obj)=>{
    return obj.password==obj.rePassword
},{
    error:"password and rePassword not matched",
    path :["rePassword"]
})

export type registerSchemaType =z.infer<typeof registerSchema>