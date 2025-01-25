import { customFetch } from "../fetcher";

export const GetTeachers = async () => {

    const data = await customFetch(`/teachers`, {
        method: 'GET',
    }
    );
    return await data;

}

export const CreateTeacher = async (data) => {
    const res = await customFetch(`/create-teacher`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }
    );
    return await res;
}

export const DeleteTeacher = async (id) => {
    const data = await customFetch(`delete-teacher/${id}`, {
        method: 'GET',
    }
    );
    return await data;
}

export const EditTeacherAcademyList = async (id, academiesId) => {

    const res = await customFetch(`/edit-teacher-academy-list/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify( { academiesId })
    }
    );
    return await res;
}


