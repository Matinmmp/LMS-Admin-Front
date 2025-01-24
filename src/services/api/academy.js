import { customFetch } from "../fetcher";

export const GetCategories = async () => {
    try {
        const data = await customFetch(`/academies`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        }
        );
        return await data;
    } catch (error) {
        return error
    }

}


// export const GetAcademies = async () => {
//     return (await (publicAxios.get('academies'))).data
// }

// export const CreateAcademy = async (data: { engName: string, faName: string, tags: string, description?: string, longDescription: string, avatar: string }) => {
//     return (await (publicAxios.post('create-academy', data))).data
// }

// export const DeleteAcademy = async (id: string) => {
//     return (await (publicAxios.get(`delete-academy/${id}`))).data
// }