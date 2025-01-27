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

export const AddSection = async (data) => {
    console.log(data);
    const res = await customFetch(`/add-section/${data?.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }
    );
    return await res;

}

export const GetSectionByCourseId = async (id) => {
    const res = await customFetch(`/get-sections/${id}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    }
    );
    return await res;

}

export const EditSectionByCourseId = async (data) => {
    // console.log(data);
    const res = await customFetch(`/edit-sections/${data?.sectionId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }
    );
    return await res;

}
