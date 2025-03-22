import { customFetch } from '../fetcher'

export const GetBlogCategories = async () => {
    try {
        const data = await customFetch(`/blogCategories`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        }
        );
        return await data;
    } catch (error) {
        return error
    }

}

export const CreateBlogCategories = async (data) => {
    const response = await customFetch(`/create-blogCategory`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

    return await response;

}



