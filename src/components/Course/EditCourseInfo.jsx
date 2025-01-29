import { setPageTitle, showNotification } from '../../features/common/headerSlice';
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from '@hookform/resolvers/yup';
import { GetAcademies } from '../../services/api/academy';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { EditCourse, GetCourseById, GetCourses } from '../../services/api/course';
import { GetCategories } from '../../services/api/category';
import { GetTeachers } from '../../services/api/teacher';
const moment = require('moment');

const schema = yup.object({
    urlName: yup.string().required("urlName is required"),//
    name: yup.string().required("English Name is required"),//
    faName: yup.string().required("Persian Name is required"),//
    description: yup.string().required("Description is required"),//
    longDescription: yup.string().required("Long Description is required"),//
    tags: yup.array().of(yup.string().required("Tag is required")),//
    folderName: yup.string().required("folderName is required"),//
    price: yup.number().required("Price is required").default(0),//
    level: yup.string().required("level is required"),// // سطح دوره (مثل مبتدی، متوسط، پیشرفته)
    status: yup.number().required("Price is required").default(0),// وضعیت دوره (0: ongoing, 1: finished, 2: stopped)
    info: yup.string(),//
    warning: yup.string(),//
    error: yup.string(),//
    previewVideoUrl: yup.string(),//
    seoMeta: yup.object({
        title: yup.string().required("SEO Title is required"),//
        description: yup.string().required("SEO Description is required"),//
        keywords: yup.string().required("Keyword is required"),//
    }),//

    discount: yup.object({
        percent: yup.number().nullable().notRequired(),
        expireTime: yup.date().nullable().notRequired(),
        usageCount: yup.number().nullable().notRequired(),
    }).notRequired(),

    createDate: yup.date().required("createDate date is required"),// // تاریخی که این کورس توی سایت اضافه شده
    endDate: yup.date().required("endDate date is required"),//  // تاریخی که این کورس توی سایت تموم شده
    releaseDate: yup.date().required("releaseDate date is required"),// // تاریخ انتشار واقعی دوره
    finishDate: yup.date().required("finishDate date is required"),// // تاریخ پایان واقعی دوره

    holeCourseVideos: yup.number().required("holeCourseVideos is required"),// // تعداد ویدیوهایی که دوره در نهایت باید داشته باشه
    courseLength: yup.number(),// // زمان دوره به ثانیه
    totalLessons: yup.number(),//
    isInVirtualPlus: yup.boolean().notRequired(),//
    showCourse: yup.boolean().notRequired(),//
    isPreOrder: yup.boolean().notRequired(),//

}).required();



function EditCourseInfo({ id }) {
    const teacherQuery = useQuery({ queryKey: ['teachers'], queryFn: GetTeachers });
    const academyQuery = useQuery({ queryKey: ['academies'], queryFn: GetAcademies });
    const courseInfoQuery = useQuery({ queryKey: ['course', id], queryFn: () => GetCourseById(id) });
    const { register, control, handleSubmit, formState: { errors }, setValue } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            discount: {
                percent: null,
                expireTime: null,
                usageCount: null,
            }
        }
    });


    const [academyId, setAcademyId] = useState("");
    const [teacherId, setTeacherId] = useState("");



    const dispatch = useDispatch();

    const [tags, setTags] = useState([]);
    const [avatar, setAvatar] = useState(null);
    const queryClient = useQueryClient();

    const courseQuery = useQuery({ queryKey: ['courses'], queryFn: GetCourses });
    const [selectedCourses, setSelectedCourses] = useState([]);
    const [isCourseOpen, setIsCourseOpen] = useState(false);
    const handleSelectCourse = (item) => {
        if (!selectedCourses.some((selected) => selected.id === item.id)) {
            setSelectedCourses([...selectedCourses, item]);
        }
        setIsCourseOpen(false); // بستن لیست پس از انتخاب
    };
    const handleRemoveCourse = (id) => {
        setSelectedCourses(selectedCourses.filter((item) => item.id !== id));
    };


    const categoryQuery = useQuery({ queryKey: ['categories'], queryFn: GetCategories });
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [isCateOpen, setIsCatOpen] = useState(false);
    const handleSelectCategory = (item) => {
        if (!selectedCategories.some((selected) => selected.id === item.id)) {
            setSelectedCategories([...selectedCategories, item]);
        }
        setIsCatOpen(false); // بستن لیست پس از انتخاب
    };
    const handleRemoveCategory = (id) => {
        setSelectedCategories(selectedCategories.filter((item) => item.id !== id));
    };


    const [links, setLinks] = useState([{ title: "", url: "" }])
    const handleAddLink = () => {
        setLinks([...links, { title: "", url: "" }]);
    };
    // حذف یک لینک
    const handleRemoveLink = (index) => {
        const newLinks = links.filter((_, i) => i !== index);
        setLinks(newLinks);
    };
    const handleLinkChange = (index, field, value) => {
        const newLinks = [...links];
        newLinks[index][field] = value;
        setLinks(newLinks);
    };



    const [files, setFiles] = useState([{ fileTitle: '', fileName: '', fileDescription: '' }])
    const handleAddFile = () => {
        console.log('asdf')
        setFiles([...files, { fileTitle: '', fileName: '', fileDescription: '' }]);
    };
    // حذف یک فایل
    const handleRemoveFile = (index) => {
        const newFiles = files.filter((_, i) => i !== index);
        setFiles(newFiles);
    };
    const handleFileChange = (index, field, value) => {
        const newFiles = [...files];
        newFiles[index][field] = value;
        setFiles(newFiles);
    };


    const editCourse = useMutation({
        mutationFn: (data) => EditCourse(data),

        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['courses'] })
            dispatch(showNotification({ message: "= Course Edited!", status: 1 }));
        },
        onError: () => {
            dispatch(showNotification({ message: "Error", status: 0 }))
        }
    })


    useEffect(() => {
        dispatch(setPageTitle({ title: "Edit Course" }));
    }, [dispatch]);

    const onSubmit = (data) => {
        // console.log({ ...data, tags, thumbnail: avatar, academyId, teacherId, relatedCourses: selectedCourses, categoryIds: selectedCategories, links, files });

        editCourse.mutate({
            ...data, tags, thumbnail: avatar, academyId, teacherId,
            relatedCourses: selectedCourses.length ? selectedCourses?.map((item) => item?._id) : []
            , categoryIds: selectedCategories.length ? selectedCategories?.map((item) => item?._id) : []
            , links, files, id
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

    useEffect(() => {
        if (!courseInfoQuery?.isError && !courseInfoQuery?.isLoading && courseInfoQuery?.isSuccess) {
            const data = courseInfoQuery?.data?.course;
            setValue('urlName', data?.urlName);
            setValue('name', data?.name);
            setValue('faName', data?.faName);
            setValue('description', data?.description);
            setValue('longDescription', data?.longDescription);
            setValue('tags', data?.tags);
            setValue('folderName', data?.folderName);
            setValue('price', data?.price);
            setValue('level', data?.level);
            setValue('status', data?.status);
            setValue('info', data?.info);
            setValue('warning', data?.warning);
            setValue('error', data?.error);
            setValue('previewVideoUrl', data?.previewVideoUrl);
            setValue('seoMeta', data?.seoMeta);

            setValue('discount.percent', data?.discount?.percent || null);
            setValue('discount.usageCount', data?.discount?.usageCount || null);
            setValue('discount.expireTime', data?.discount?.expireTime ? moment(data?.discount?.expireTime).format("YYYY-MM-DDTHH:mm") : null);

            setValue('createDate', moment(data?.createDate).format("YYYY-MM-DDTHH:mm"));
            setValue('endDate', moment(data?.endDate).format("YYYY-MM-DDTHH:mm"));
            setValue('releaseDate', moment(data?.releaseDate).format("YYYY-MM-DDTHH:mm"));
            setValue('finishDate', moment(data?.finishDate).format("YYYY-MM-DDTHH:mm"));



            setValue('holeCourseVideos', data?.holeCourseVideos);
            setValue('courseLength', data?.courseLength);
            setValue('totalLessons', data?.totalLessons);
            setValue('isInVirtualPlus', data?.isInVirtualPlus);
            setValue('showCourse', data?.showCourse);
            setValue('isPreOrder', data?.isPreOrder);

            setTeacherId(data?.teacherId)
            setAcademyId(data?.academyId)
            setFiles(data?.files)
            setLinks(data?.links)
            setTags(data?.tags)
            setAvatar(data?.thumbnail?.imageUrl)

            console.log('discount',)

            if (!categoryQuery?.isError && !categoryQuery?.isLoading && categoryQuery?.isSuccess) {
                setSelectedCategories(categoryQuery?.data?.categories.filter(item => data?.categoryIds.includes(item._id)))

            }
            if (!courseQuery?.isError && !courseQuery?.isLoading && courseQuery?.isSuccess) {

                setSelectedCourses(courseQuery?.data?.courses.filter(item => data?.relatedCourses.includes(item._id)))
            }


        }
    }, [courseInfoQuery?.isLoading, categoryQuery.isLoading, courseQuery.isLoading])

    return (
        <div >
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
                {/* urlName */}
                <label className="form-control w-full">
                    <div className="label label-text">URL Name</div>
                    <input type="text" placeholder="URL Name" className="input input-bordered w-full input-info" {...register("urlName")} />
                    {errors.urlName && <p className="text-red-500">{errors.urlName.message}</p>}
                </label>

                {/* name */}
                <label className="form-control w-full">
                    <div className="label label-text">Name</div>
                    <input type="text" placeholder="Name" className="input input-bordered w-full input-info" {...register("name")} />
                    {errors.name && <p className="text-red-500">{errors.name.message}</p>}
                </label>

                {/* faname */}
                <label className="form-control w-full">
                    <div className="label label-text">Fa Name</div>
                    <input type="text" placeholder="faName" className="input input-bordered w-full input-info" {...register("faName")} />
                    {errors.faName && <p className="text-red-500">{errors.faName.message}</p>}
                </label>

                <div className='flex items-center gap-4'>

                    {/* isInVirtualPlus */}
                    <div className="form-control">
                        <label className="cursor-pointer label">
                            <span className="label-text">Is In Virtual Plus</span>
                            <input type="checkbox" className="checkbox checkbox-primary" {...register("isInVirtualPlus")} />
                        </label>
                    </div>

                    {/* showCourse */}
                    <div className="form-control">
                        <label className="cursor-pointer label">
                            <span className="label-text">Show Course</span>
                            <input type="checkbox" className="checkbox checkbox-primary" {...register("showCourse")} />
                        </label>
                    </div>

                    {/* isPreOrder */}
                    <div className="form-control">
                        <label className="cursor-pointer label">
                            <span className="label-text">is PreOrder</span>
                            <input type="checkbox" className="checkbox checkbox-primary" {...register("isPreOrder")} />
                        </label>
                    </div>

                </div>

                {/* previewVideoUrl */}
                <label className="form-control w-full">
                    <div className="label label-text">Preview VideoUrl</div>
                    <input type="text" placeholder="Preview VideoUrl" className="input input-bordered w-full input-info" {...register("previewVideoUrl")} />
                    {errors.previewVideoUrl && <p className="text-red-500">{errors.previewVideoUrl.message}</p>}
                </label>

                {/* folderName */}
                <label className="form-control w-full">
                    <div className="label label-text">Folder Name</div>
                    <input type="text" placeholder="Folder Name" className="input input-bordered w-full input-info" {...register("folderName")} />
                    {errors.folderName && <p className="text-red-500">{errors.folderName.message}</p>}
                </label>

                {/* price */}
                <label className="form-control w-full">
                    <div className="label label-text">Price</div>
                    <input type="number" placeholder="price" className="input input-bordered w-full input-info" {...register("price")} />
                    {errors.price && <p className="text-red-500">{errors.price.message}</p>}
                </label>

                {/* Discount */}
                <div className='flex items-center gap-2'>
                    <label className="form-control w-full">
                        <div className="label label-text">Percent</div>
                        <input type="number" placeholder="percent" className="input input-bordered w-full input-info" {...register("discount.percent")} />
                        {errors.percent && <p className="text-red-500">{errors.percent.message}</p>}
                    </label>

                    <label className="form-control w-full">
                        <div className="label label-text">Expire Time</div>
                        <input type="datetime-local" placeholder="expireTime" className="input input-bordered w-full input-info" {...register("discount.expireTime")} />
                        {errors.expireTime && <p className="text-red-500">{errors.expireTime.message}</p>}
                    </label>

                    <label className="form-control w-full">
                        <div className="label label-text">Usage Count</div>
                        <input type="number" placeholder="usageCount" className="input input-bordered w-full input-info" {...register("discount.usageCount")} />
                        {errors.usageCount && <p className="text-red-500">{errors.usageCount.message}</p>}
                    </label>
                </div>

                {/* level */}
                <label className="form-control w-full">
                    <div className="label label-text">Level</div>
                    <input type="text" placeholder="level" className="input input-bordered w-full input-info" {...register("level")} />
                    {errors.level && <p className="text-red-500">{errors.level.message}</p>}
                </label>

                {/* status */}
                <label className="form-control w-full">
                    <div className="label label-text">Status</div>
                    <input type="number" placeholder="status" className="input input-bordered w-full input-info" {...register("status")} />
                    {errors.status && <p className="text-red-500">{errors.status.message}</p>}
                </label>

                {/* holeCourseVideos */}
                <label className="form-control w-full">
                    <div className="label label-text">Hole Course Videos</div>
                    <input type="number" placeholder="holeCourseVideos" className="input input-bordered w-full input-info" {...register("holeCourseVideos")} />
                    {errors.holeCourseVideos && <p className="text-red-500">{errors.holeCourseVideos.message}</p>}
                </label>

                {/* courseLength */}
                <label className="form-control w-full">
                    <div className="label label-text">Course Length</div>
                    <input type="number" placeholder="courseLength" className="input input-bordered w-full input-info" {...register("courseLength")} />
                    {errors.courseLength && <p className="text-red-500">{errors.courseLength.message}</p>}
                </label>

                {/* totalLessons */}
                <label className="form-control w-full">
                    <div className="label label-text">Total Lessons</div>
                    <input type="number" placeholder="totalLessons" className="input input-bordered w-full input-info" {...register("totalLessons")} />
                    {errors.totalLessons && <p className="text-red-500">{errors.totalLessons.message}</p>}
                </label>


                {/* createDate */}
                <label className="form-control w-full">
                    <div className="label label-text">تاریخی که این کورس توی سایت اضافه شده</div>
                    <input type="datetime-local" placeholder="createDate" className="input input-bordered w-full input-info" {...register("createDate")} />
                    {errors.createDate && <p className="text-red-500">{errors.createDate.message}</p>}
                </label>

                {/* endDate */}
                <label className="form-control w-full">
                    <div className="label label-text">تاریخی که این کورس توی سایت تموم شده</div>
                    <input type="datetime-local" placeholder="endDate" className="input input-bordered w-full input-info" {...register("endDate")} />
                    {errors.endDate && <p className="text-red-500">{errors.endDate.message}</p>}
                </label>

                {/* releaseDate */}
                <label className="form-control w-full">
                    <div className="label label-text">تاریخ انتشار واقعی دوره</div>
                    <input type="datetime-local" placeholder="releaseDate" className="input input-bordered w-full input-info" {...register("releaseDate")} />
                    {errors.releaseDate && <p className="text-red-500">{errors.releaseDate.message}</p>}
                </label>

                {/* finishDate */}
                <label className="form-control w-full">
                    <div className="label label-text">تاریخ پایان واقعی دوره</div>
                    <input type="datetime-local" placeholder="finishDate" className="input input-bordered w-full input-info" {...register("finishDate")} />
                    {errors.finishDate && <p className="text-red-500">{errors.finishDate.message}</p>}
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

                {/* academy */}
                <label className="mt-4 form-control w-full">
                    <div className="label label-text">Academy</div>
                    <select value={academyId} className=" select select-primary w-full " onChange={(e) => setAcademyId(e.target.value)}>
                        <option disabled selected value={''}>هیچکدام</option>
                        {
                            academyQuery?.data?.academies?.map((ac, index) =>
                                <option key={index} value={ac._id}>{ac?.engName}</option>
                            )
                        }
                    </select>
                </label>

                {/* teacher */}
                <label className="mt-4 form-control w-full">
                    <div className="label label-text">Teacher</div>
                    <select value={teacherId} className=" select select-primary w-full " onChange={(e) => setTeacherId(e.target.value)}>
                        <option disabled selected value={''}>هیچکدام</option>
                        {
                            teacherQuery?.data?.teachers?.map((te, index) =>
                                <option key={index} value={te._id}>{te?.engName}</option>
                            )
                        }
                    </select>
                </label>

                {/* category */}
                <div className="mt-6 relative">
                    {/* دکمه باز کردن لیست */}
                    <button type="button" className="btn btn-outline w-full" onClick={() => setIsCatOpen(!isCourseOpen)}>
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
                        {selectedCategories?.map((item) => (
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
                        {selectedCourses?.map((item) => (
                            <div key={item._id} className="badge badge-outline p-3 flex items-center gap-2">
                                {item.name}
                                <button type="button" className="text-red-500 hover:text-red-700" onClick={() => handleRemoveCourse(item.id)}>
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* links */}
                <div className="mt-6 space-y-4">
                    {/* دکمه اضافه کردن لینک جدید */}
                    <button type="button" className="btn  btn-primary" onClick={handleAddLink}>
                        Add Link
                    </button>

                    {/* لیست لینک‌ها */}
                    {links?.map((link, index) => (
                        <div key={index} className="flex items-center gap-2">
                            {/* فیلد تایتل */}
                            <input type="text" placeholder="عنوان" className="input input-bordered w-full"
                                value={link.title} onChange={(e) => handleLinkChange(index, "title", e.target.value)} />

                            {/* فیلد URL */}
                            <input type="text" placeholder="لینک" className="input input-bordered w-full"
                                value={link.url} onChange={(e) => handleLinkChange(index, "url", e.target.value)} />

                            {/* دکمه حذف لینک */}
                            <button type="button" className="btn btn-circle btn-sm btn-error" onClick={() => handleRemoveLink(index)}>
                                &times;
                            </button>
                        </div>
                    ))}
                </div>

                {/* files */}
                <div className="mt-10 space-y-4">
                    {/* دکمه اضافه کردن فایل جدید */}
                    <button type="button" className="btn  btn-primary" onClick={handleAddFile}>
                        Add File
                    </button>

                    {/* لیست فایل ها */}
                    {files?.map((file, index) => (
                        <div key={index} className="flex items-center gap-2">
                            {/* فیلد تایتل */}
                            <input type="text" placeholder="عنوان" className="input input-bordered w-full"
                                value={file.fileTitle} onChange={(e) => handleFileChange(index, "fileTitle", e.target.value)} />

                            {/* فیلد URL */}
                            <input type="text" placeholder="لینک" className="input input-bordered w-full"
                                value={file.fileName} onChange={(e) => handleFileChange(index, "fileName", e.target.value)} />

                            <input type="text" placeholder="توضیحات" className="input input-bordered w-full"
                                value={file.fileDescription} onChange={(e) => handleFileChange(index, "fileDescription", e.target.value)} />

                            {/* دکمه حذف لینک */}
                            <button type="button" className="btn btn-circle btn-sm btn-error" onClick={() => handleRemoveFile(index)}>
                                &times;
                            </button>
                        </div>
                    ))}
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

                {/* info */}
                <label className="form-control w-full">
                    <div className="label label-text">Info</div>
                    <input type="text" placeholder="info" className="input input-bordered w-full input-info" {...register("info")} />
                    {errors.info && <p className="text-red-500">{errors.info.message}</p>}
                </label>

                {/* warning */}
                <label className="form-control w-full">
                    <div className="label label-text">Warning</div>
                    <input type="text" placeholder="warning" className="input input-bordered w-full input-info" {...register("warning")} />
                    {errors.warning && <p className="text-red-500">{errors.warning.message}</p>}
                </label>

                {/* error */}
                <label className="form-control w-full">
                    <div className="label label-text">Error</div>
                    <input type="text" placeholder="error" className="input input-bordered w-full input-info" {...register("error")} />
                    {errors.error && <p className="text-red-500">{errors.error.message}</p>}
                </label>

                <button type="submit" className="btn btn-primary mt-6">Submit</button>
            </form>
        </div>
    );
}

export default EditCourseInfo;



