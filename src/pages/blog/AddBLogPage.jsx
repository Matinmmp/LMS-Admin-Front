import { setPageTitle, showNotification } from '../../features/common/headerSlice';
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { CreateCourse, GetCourses } from '../../services/api/course';
import { GetCategories } from '../../services/api/category';

import { CreateBlog, GetBlogCategories, GetBlogs } from '../../services/api/blog';
import { yupResolver } from '@hookform/resolvers/yup';



// g = {
//     relatedBlogs: mongoose.Schema.Types.ObjectId[]; 
//     relatedCourse: mongoose.Schema.Types.ObjectId[];
//     publishDate: Date; 
// }

const schema = yup.object({
    title: yup.string().required("title Name is required"),//
    slug: yup.string().required("slug is required"),//
    description: yup.string().required("Description is required"),//
    longDescription: yup.string().required("Long Description is required"),//
    tags: yup.array().of(yup.string().required("Tag is required")),//
    seoMeta: yup.object({
        title: yup.string().required("SEO Title is required"),//
        description: yup.string().required("SEO Description is required"),//
        keywords: yup.string().required("Keyword is required"),//
    }),//

    publishDate: yup.date().required("publishDate date is required"),// // تاریخ انتشار واقعی دوره

    readingTime: yup.number(),//
    isInSlider: yup.boolean().notRequired(),//
    isSpecial: yup.boolean().notRequired(),//
    isFeatured: yup.boolean().notRequired(),//
}).required();

function AddBLogPage() {
    const dispatch = useDispatch();
    let navigate = useNavigate();
    const { register, control, handleSubmit, formState: { errors }, setValue } = useForm({ resolver: yupResolver(schema) });

    const [tags, setTags] = useState([]);
    const [avatar, setAvatar] = useState(null);
    const queryClient = useQueryClient();

    const courseQuery = useQuery({ queryKey: ['courses'], queryFn: GetCourses });

    const [selectedCourses, setSelectedCourses] = useState([]);
    const [isCourseOpen, setIsCourseOpen] = useState(false);
    const handleSelectCourse = (item) => {
        if (!selectedCourses.some((selected) => selected._id === item._id)) {
            setSelectedCourses([...selectedCourses, item]);
        }
        setIsCourseOpen(false); // بستن لیست پس از انتخاب
    };
    const handleRemoveCourse = (id) => {
        setSelectedCourses(selectedCourses.filter((item) => item.id !== id));
    };


    const categoryQuery = useQuery({ queryKey: ['categories'], queryFn: GetBlogCategories });
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [isCateOpen, setIsCatOpen] = useState(false);
    const handleSelectCategory = (item) => {
        if (!selectedCategories.some((selected) => selected._id === item._id)) {
            setSelectedCategories([...selectedCategories, item]);
        }
        setIsCatOpen(false); // بستن لیست پس از انتخاب
    };
    const handleRemoveCategory = (id) => {
        setSelectedCategories(selectedCategories.filter((item) => item.id !== id));
    };


    const blogQuery = useQuery({ queryKey: ['blogs'], queryFn: GetBlogs });
    const [selectedBlogs, setSelectedBlogs] = useState([]);
    const [isBlogOpen, setIsBlogOpen] = useState(false);
    const handleSelectBlog = (item) => {
        if (!selectedBlogs.some((selected) => selected._id === item._id)) {
            setSelectedBlogs([...selectedBlogs, item]);
        }
        setIsBlogOpen(false); // بستن لیست پس از انتخاب
    };
    const handleRemoveBlog = (id) => {
        setSelectedBlogs(selectedBlogs.filter((item) => item.id !== id));
    };


    const postBlog = useMutation({
        mutationFn: (data) => CreateBlog(data),

        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['bolog'] })
            dispatch(showNotification({ message: "New Blog Added!", status: 1 }));
            navigate("/app/blogs");
        },
        onError: () => {
            dispatch(showNotification({ message: "Error", status: 0 }))
        }
    })

    useEffect(() => {
        dispatch(setPageTitle({ title: "Add Blog" }));
    }, [dispatch]);

    const onSubmit = (data) => {
        postBlog.mutate({
            ...data, tags, thumbnail: avatar,
            relatedCourses: selectedCourses.length ? selectedCourses?.map((item) => item?._id) : [],
            relatedBlogs: selectedBlogs.length ? selectedBlogs?.map((item) => item?._id) : [],
            categoryIds: selectedCategories.length ? selectedCategories?.map((item) => item?._id) : []
        });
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



    const [header, setHeader] = useState([]);

    const handleAddHeader = () => {
        setHeader([...header, ""]);
    };

    const handleHeaderChange = (index, value) => {
        const newHeader = [...header];
        newHeader[index] = value;
        setHeader(newHeader);
    };

    const handleRemoveHeader = (index) => {
        const headerTag = header.filter((_, i) => i !== index);
        setHeader(headerTag);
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
        <div >
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
                {/* slug */}
                <label className="form-control w-full">
                    <div className="label label-text">Slug</div>
                    <input type="text" placeholder="URL Name" className="input input-bordered w-full input-info" {...register("slug")} />
                    {errors.slug && <p className="text-red-500">{errors.slug.message}</p>}
                </label>

                {/* title */}
                <label className="form-control w-full">
                    <div className="label label-text">Title</div>
                    <input type="text" placeholder="Name" className="input input-bordered w-full input-info" {...register("title")} />
                    {errors.title && <p className="text-red-500">{errors.title.message}</p>}
                </label>

                <div className='flex items-center gap-4'>

                    {/* isInSlider */}
                    <div className="form-control">
                        <label className="cursor-pointer label">
                            <span className="label-text">isInSlider</span>
                            <input type="checkbox" className="checkbox checkbox-primary" {...register("isInSlider")} />
                        </label>
                    </div>

                    {/* isSpecial */}
                    <div className="form-control">
                        <label className="cursor-pointer label">
                            <span className="label-text">isSpecial</span>
                            <input type="checkbox" className="checkbox checkbox-primary" {...register("isSpecial")} />
                        </label>
                    </div>

                    {/* isFeatured */}
                    <div className="form-control">
                        <label className="cursor-pointer label">
                            <span className="label-text">isFeatured</span>
                            <input type="checkbox" className="checkbox checkbox-primary" {...register("isFeatured")} />
                        </label>
                    </div>


                </div>

                {/* publishDate */}
                <label className="form-control w-full">
                    <div className="label label-text">تاریخ انتشار  </div>
                    <input type="datetime-local" placeholder="publishDate" className="input input-bordered w-full input-info" {...register("publishDate")} />
                    {errors.publishDate && <p className="text-red-500">{errors.publishDate.message}</p>}
                </label>

                {/* description */}
                <label className="form-control w-full">
                    <div className="label label-text">Description</div>
                    <textarea rows={5} placeholder="Description" className="textarea textarea-bordered w-full textarea-info" {...register("description")} />
                    {errors.description && <p className="text-red-500">{errors.description.message}</p>}
                </label>

                {/* longDescription */}
                <label className="form-control w-full">
                    <div className="label label-text">Long Description</div>
                    <textarea rows={5} placeholder="Long Description" className="textarea textarea-bordered w-full textarea-info" {...register("longDescription")} />
                    {errors.longDescription && <p className="text-red-500">{errors.longDescription.message}</p>}
                </label>

                {/* tags */}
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

                {/* header */}
                <div className="form-control w-full">
                    <div className="label label-text">Headers</div>
                    {header.map((header, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                            <input
                                type="text"
                                placeholder="Tag"
                                className="input input-bordered w-full input-info"
                                value={header}
                                onChange={(e) => handleHeaderChange(index, e.target.value)}
                            />
                            <button type="button" className="btn btn-error" onClick={() => handleRemoveHeader(index)}>Remove</button>
                        </div>
                    ))}
                    <button type="button" className="btn btn-primary" onClick={handleAddHeader}>Add Header</button>
                </div>

                {/* category */}
                <div className="mt-6 relative">
                    {/* دکمه باز کردن لیست */}
                    <button type="button" className="btn btn-outline w-full" onClick={() => setIsCatOpen(!isCateOpen)}>
                        دسته بندی ها
                    </button>

                    {/* لیست آیتم‌ها */}
                    {isCateOpen && (
                        <div className="absolute mt-2 w-full bg-base-300 border border-gray-300 rounded-lg shadow-lg z-10">
                            {categoryQuery?.data?.categories?.map((item) => (
                                <div key={item._id} className="p-2 hover:bg-gray-300 cursor-pointer" onClick={() => handleSelectCategory(item)} >
                                    {item.name}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* نمایش آیتم‌های انتخاب شده */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {selectedCategories.map((item) => (
                            <div key={item._id} className="badge badge-outline p-3 flex items-center gap-2">
                                {item.name}
                                <button type="button" className="text-red-500 hover:text-red-700" onClick={() => handleRemoveCategory(item.id)}>
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* relatedCourse */}
                <div className="mt-6 relative">
                    {/* دکمه باز کردن لیست */}
                    <button type="button" className="btn btn-outline w-full" onClick={() => setIsCourseOpen(!isCourseOpen)}>
                        دوره های مرتبط
                    </button>

                    {/* لیست آیتم‌ها */}
                    {isCourseOpen && (
                        <div className="absolute mt-2 w-full bg-base-300 border border-gray-300 rounded-lg shadow-lg z-10">
                            {courseQuery?.data?.courses?.map((item) => (
                                <div key={item._id} className="p-2 hover:bg-gray-300 cursor-pointer" onClick={() => handleSelectCourse(item)} >
                                    {item.name}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* نمایش آیتم‌های انتخاب شده */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {selectedCourses.map((item) => (
                            <div key={item._id} className="badge badge-outline p-3 flex items-center gap-2">
                                {item.name}
                                <button type="button" className="text-red-500 hover:text-red-700" onClick={() => handleRemoveCourse(item.id)}>
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* relatedBlogs */}
                <div className="mt-6 relative">
                    {/* دکمه باز کردن لیست */}
                    <button type="button" className="btn btn-outline w-full" onClick={() => setIsBlogOpen(!isBlogOpen)}>
                        بلاگ های مرتبط
                    </button>

                    {/* لیست آیتم‌ها */}
                    {isBlogOpen && (
                        <div className="absolute mt-2 w-full bg-base-300 border border-gray-300 rounded-lg shadow-lg z-10">
                            {blogQuery?.data?.blogs?.map((item) => (
                                <div key={item._id} className="p-2 hover:bg-gray-300 cursor-pointer" onClick={() => handleSelectBlog(item)} >
                                    {item.name}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* نمایش آیتم‌های انتخاب شده */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {selectedBlogs.map((item) => (
                            <div key={item._id} className="badge badge-outline p-3 flex items-center gap-2">
                                {item.title}
                                <button type="button" className="text-red-500 hover:text-red-700" onClick={() => handleRemoveBlog(item.id)}>
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* thumbnail */}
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

                {/* set title */}
                <label className="form-control w-full">
                    <div className="label label-text">SEO Title</div>
                    <input type="text" placeholder="SEO Title" className="input input-bordered w-full input-info" {...register("seoMeta.title")} />
                    {errors.seoMeta?.title && <p className="text-red-500">{errors.seoMeta.title.message}</p>}
                </label>

                {/* seo description */}
                <label className="form-control w-full">
                    <div className="label label-text">SEO Description</div>
                    <textarea rows={5} placeholder="SEO Description" className="textarea textarea-bordered w-full textarea-info" {...register("seoMeta.description")} />
                    {errors.seoMeta?.description && <p className="text-red-500">{errors.seoMeta.description.message}</p>}
                </label>

                {/* seo keywords */}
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

export default AddBLogPage;




