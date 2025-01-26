import { customFetch } from "../fetcher";

export const GetCourses = async () => {

    const data = await customFetch(`/courses`, {
        method: 'GET',
    }
    );
    return await data;

}

// export const CreateAcademy = async (data) => {
//     const res = await customFetch(`/create-academy`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(data)
//     }
//     );
//     return await res;

// }

// export const DeleteAcademy = async (id) => {
//     const res = await customFetch(`/delete-academy/${id}`, {
//         method: 'GET',
//     }
//     );
//     return await res;
// }