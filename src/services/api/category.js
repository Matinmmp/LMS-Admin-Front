import { customFetch } from '../fetcher'

export const GetCategories = async () => {
    try {
        const data = await customFetch(`/categories`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        }
        );
        return await data;
    } catch (error) {
        return error
    }

}

export const CreateCategories = async (data) => {
    const response = await customFetch(`/create-category`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

    return await response;

}

export const DeleteCategory = async (id) => {
    const response = await customFetch(`/delete-category/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

    return await response;
}


// export const CreateCourse = async (data: any) => {
//     return (await (publicAxios.post(`create-course`, data))).data
// }

// export const GetAllCourse = async () => {
//     return (await (publicAxios.get(`courses`))).data
// }

// export const DeleteCourse = async (id: string) => {
//     return (await (publicAxios.get(`/delete-course/${id}`))).data
// }

// export const EditCourse = async ({id,data}:{id:string,data:any}) => {
//     return (await (publicAxios.post(`/edit-course/${id}`,data))).data
// }

// export const GetCourseById = async (id: string) => {
//     return (await (publicAxios.get(`/get-course/${id}`))).data
// }
