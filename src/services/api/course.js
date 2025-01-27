import { customFetch } from "../fetcher";

export const GetCourses = async () => {

    const data = await customFetch(`/courses`, {
        method: 'GET',
    }
    );
    return await data;

}

export const CreateCourse = async (data) => {
    const res = await customFetch(`/create-course`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }
    );
    return await res;

}

export const EditCourse = async (data) => {
    console.log(data);
    const res = await customFetch(`/edit-course/${data?.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }
    );
    return await res;

}

export const GetCourseById = async (id) => {
    const res = await customFetch(`/get-course/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    }
    );
    return await res;

}
