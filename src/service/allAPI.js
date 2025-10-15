import commonAPI from "./commonAPI"
import BASEURL from "./serviceURL"

//1.add resume - POST - steps component,reqBody lu data arikum
export const addResumeAPI= async(reqBody)=>{
    return await commonAPI("POST",`${BASEURL}/all-resumes`,reqBody)
}
//2.get resume
export const getResumeAPI= async(id)=>{
    return await commonAPI("GET",`${BASEURL}/all-resumes/${id}`,{})
}
//3.update resume
export const UpdateResumeAPI= async(id,reqBody)=>{
    return await commonAPI("PUT",`${BASEURL}/all-resumes/${id}`,reqBody)
}

//get all resume
export const getAllResumesAPI= async()=>{
    return await commonAPI("GET",`${BASEURL}/all-resumes`)

}
//4.delete resume

export const deleteResumeAPI= async(id)=>{
    return await commonAPI("delete",`${BASEURL}/all-resumes/${id}`)
}