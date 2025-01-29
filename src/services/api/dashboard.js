import { customFetch } from "../fetcher";

export const updateCourseRatings = async () => {
    const data = await customFetch(`/updateCourseRatings`, {method: 'GET'});
    return await data;
}

export const updateAcademyRatings = async () => {
    const data = await customFetch(`/updateAcademyRatings`, {method: 'GET'});
    return await data;
}

export const updateTeacherRatings = async () => {
    const data = await customFetch(`/updateTeacherRatings`, {method: 'GET'});
    return await data;
}

export const updateCourseDetails = async () => {
    const data = await customFetch(`/updateCourseDetails`, {method: 'GET'});
    return await data;
}
