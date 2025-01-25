import { setPageTitle, showNotification } from '../../features/common/headerSlice';
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from '@hookform/resolvers/yup';
import { CreateAcademy } from '../../services/api/academy';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Navigate, redirect, useNavigate } from 'react-router-dom';

const schema = yup.object({
    engName: yup.string().required("English Name is required"),
    faName: yup.string().required("Persian Name is required"),
    tags: yup.array().of(yup.string().required("Tag is required")),
    description: yup.string().required("Description is required"),
    longDescription: yup.string().required("Long Description is required"),
    // avatar: yup.object({
    //     imageName: yup.string().required("Image Name is required"),
    //     imageUrl: yup.string().required("Image URL is required"),
    // }),
    seoMeta: yup.object({
        title: yup.string().required("SEO Title is required"),
        description: yup.string().required("SEO Description is required"),
        keywords: yup.string().required("Keyword is required"),
    }),
}).required();

function Addpage() {
    const dispatch = useDispatch();
    let navigate = useNavigate();
    const { register, control, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) });
    const [tags, setTags] = useState([]);
    const [avatar, setAvatar] = useState(null);
    const queryClient = useQueryClient();

    const postAcademy = useMutation({
        mutationFn: (data) => CreateAcademy(data),
      
        onSuccess:async () => {
             await queryClient.invalidateQueries({ queryKey: ['academies'] })
            dispatch(showNotification({ message: "New Academy Added!", status: 1 }));
            navigate("/app/academies");
        },
        onError: () => {
            dispatch(showNotification({ message: "Error", status: 0 }))
        }
    })


    useEffect(() => {
        dispatch(setPageTitle({ title: "Add Academies" }));
    }, [dispatch]);

    const onSubmit = (data) => {
        // console.log({ ...data, tags, avatar });
        postAcademy.mutate({ ...data, tags, avatar });
        

    };

    const handleAddTag = () => {
        setTags([...tags, ""]);
    };

    const handleTagChange = (index, value) => {
        const newTags = [...tags];
        newTags[index] = value;
        setTags(newTags);
    };

    const handleRemoveTag = (index) => {
        const newTags = tags.filter((_, i) => i !== index);
        setTags(newTags);
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatar(reader.result,);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveAvatar = () => {
        setAvatar(null);
    };

    return (
        <div className='flex flex-col gap-6'>
            <form onSubmit={handleSubmit(onSubmit)}>

                <label className="form-control w-full">
                    <div className="label label-text">Eng Name</div>
                    <input type="text" placeholder="Eng Name" className="input input-bordered w-full input-info" {...register("engName")} />
                    {errors.engName && <p className="text-red-500">{errors.engName.message}</p>}
                </label>

                <label className="form-control w-full">
                    <div className="label label-text">Fa Name</div>
                    <input type="text" placeholder="Fa Name" className="input input-bordered w-full input-info" {...register("faName")} />
                    {errors.faName && <p className="text-red-500">{errors.faName.message}</p>}
                </label>

                <label className="form-control w-full">
                    <div className="label label-text">Description</div>
                    <textarea rows={5} placeholder="Description" className="textarea textarea-bordered w-full textarea-info" {...register("description")} />
                    {errors.description && <p className="text-red-500">{errors.description.message}</p>}
                </label>

                <label className="form-control w-full">
                    <div className="label label-text">Long Description</div>
                    <textarea rows={5} placeholder="Long Description" className="textarea textarea-bordered w-full textarea-info" {...register("longDescription")} />
                    {errors.longDescription && <p className="text-red-500">{errors.longDescription.message}</p>}
                </label>

                <div className="form-control w-full">
                    <div className="label label-text">Tags</div>
                    {tags.map((tag, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                            <input
                                type="text"
                                placeholder="Tag"
                                className="input input-bordered w-full input-info"
                                value={tag}
                                onChange={(e) => handleTagChange(index, e.target.value)}
                            />
                            <button type="button" className="btn btn-error" onClick={() => handleRemoveTag(index)}>Remove</button>
                        </div>
                    ))}
                    <button type="button" className="btn btn-primary" onClick={handleAddTag}>Add Tag</button>
                </div>

                <div className="form-control w-full">
                    <div className="label label-text">Avatar</div>
                    {avatar ? (
                        <div className="flex items-center gap-2">
                            <img src={avatar} className="w-40 h-40 rounded" />
                            <button type="button" className="btn btn-error" onClick={handleRemoveAvatar}>Remove</button>
                        </div>
                    ) : (
                        <input type="file" className="file-input file-input-bordered w-full file-input-info" onChange={handleAvatarChange} />
                    )}
                </div>

                <label className="form-control w-full">
                    <div className="label label-text">SEO Title</div>
                    <input type="text" placeholder="SEO Title" className="input input-bordered w-full input-info" {...register("seoMeta.title")} />
                    {errors.seoMeta?.title && <p className="text-red-500">{errors.seoMeta.title.message}</p>}
                </label>

                <label className="form-control w-full">
                    <div className="label label-text">SEO Description</div>
                    <textarea rows={5} placeholder="SEO Description" className="textarea textarea-bordered w-full textarea-info" {...register("seoMeta.description")} />
                    {errors.seoMeta?.description && <p className="text-red-500">{errors.seoMeta.description.message}</p>}
                </label>

                <div className="form-control w-full">
                    <div className="label label-text">SEO Keywords</div>
                    <Controller
                        name="seoMeta.keywords"
                        control={control}
                        defaultValue={[]}
                        render={({ field }) => (
                            <input type="text" placeholder="SEO Keywords" className="input input-bordered w-full input-info" {...field} />
                        )}
                    />
                    {errors.seoMeta?.keywords && <p className="text-red-500">{errors.seoMeta.keywords.message}</p>}
                </div>

                <button type="submit" className="btn btn-primary mt-6">Submit</button>
            </form>
        </div>
    );
}

export default Addpage;