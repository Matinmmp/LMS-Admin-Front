import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { setPageTitle, showNotification } from "../../../features/common/headerSlice";
import { AddSection as AddSectionFun, GetSectionByCourseId, AddLesson as AddLessonFun, getSectionsWithLessonsByCourseId, EditLessonById } from '../../../services/api/course'

const schema = yup.object({
    lessonTitle: yup.string().required("lessonTitle is required"),//
    lessonLength: yup.number(),//
    order: yup.number(),//
    info: yup.string(),//
    warning: yup.string(),//
    error: yup.string(),//
    isFree: yup.boolean().notRequired(),//
    lessonType: yup.string().oneOf(["video", "quiz", "text", "file"], "Invalid lesson type").required("lessonType is required"),//
    lessonFile: yup.object({
        fileTitle: yup.string().required("File Title is required"),//
        fileName: yup.string().required("File Name is required"),//
        description: yup.string()
    }),//

}).required();


function LessonList({ id }) {

    const sectionsLessonsQuery = useQuery({ queryKey: ['sectionswithlessons'], queryFn: () => getSectionsWithLessonsByCourseId(id) });
    const [active, setActive] = useState(0);
    const [section, setSection] = useState(null);
    const [lesson, setLesson] = useState(null);
    const { register, control, handleSubmit, formState: { errors }, setValue } = useForm({ resolver: yupResolver(schema) });
    const dispatch = useDispatch();

    const queryClient = useQueryClient();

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


    const addLesson = useMutation({
        mutationFn: (data) => EditLessonById(data),

        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['sections'] })
            await queryClient.invalidateQueries({ queryKey: ['lessons'] })
            dispatch(showNotification({ message: "Lesson Add", status: 1 }));
        },

        onError: (e) => {
            console.log(e)
            dispatch(showNotification({ message: "Error", status: 0 }))
        }
    })

    useEffect(() => {
        dispatch(setPageTitle({ title: "Lesson List" }));
    }, [dispatch]);

    const onSubmit = (data) => {
        addLesson.mutate({ ...data, links: links, attachedFile: files, lessonId: lesson._id });
    };


    const handleLessonClick = (sectionIndex, lessonIndex, index) => {
        if (!sectionsLessonsQuery?.isLoading && sectionsLessonsQuery?.isSuccess && sectionsLessonsQuery?.data?.sections?.length) {
            const section = sectionsLessonsQuery?.data?.sections[sectionIndex];
            const lesson = section?.lessonsList[lessonIndex];
            setLesson(lesson)
            setSection(section)
            setActive(index)

            setValue("error", lesson?.error)
            setValue("warning", lesson?.warning)
            setValue("info", lesson?.info)
            setValue("lessonTitle", lesson?.lessonTitle)
            setValue("isFree", lesson?.isFree)
            setValue("lessonType", lesson?.lessonType)
            setValue("lessonLength", lesson?.lessonLength)
            setValue("order", lesson?.order)

            setValue("lessonFile.description", lesson?.lessonFile?.description)
            setValue("lessonFile.fileName", lesson?.lessonFile?.fileName)
            setValue("lessonFile.fileTitle", lesson?.lessonFile?.fileTitle)

            setFiles(lesson?.attachedFile)
            setLinks(lesson?.links)

        }

    }

    return (
        <div className="flex gap-4">
            <ul className="menu flex flex-col !flex-nowrap bg-base-200 min-w-[25rem] max-h-[30rem] overflow-y-scroll p-4 rounded-md">
                {
                    !sectionsLessonsQuery?.isLoading && sectionsLessonsQuery?.isSuccess &&
                    sectionsLessonsQuery?.data?.sections?.map((section, index1) => {
                        return (
                            <li >
                                <details open key={index1}>
                                    <summary>

                                        <p>{index1 + 1 + " --- " + section?.sectionName}</p>

                                    </summary>

                                    <ul>
                                        {section?.lessonsList?.map((lesson, index2) => {
                                            return (
                                                <li className="text-primary" key={index2}>
                                                    <a className={`${index1 + index2 === active ? 'active' : ''} cursor-pointer`}
                                                        onClick={() => handleLessonClick(index1, index2, index1 + index2)}>
                                                        {lesson?.lessonTitle}
                                                    </a>
                                                </li>
                                            )
                                        })}


                                    </ul>
                                </details>
                            </li>
                        )
                    })
                }


            </ul>
            <div className="w-full">
                <p className="text-primary text-xl font-semibold">{section?.sectionName}</p>
                <p className="mt-6 text-primary text-lg font-semibold">{lesson?.lessonTitle}</p>

                <form onSubmit={handleSubmit(onSubmit)} className='mt-8 flex flex-col gap-4'>

                    {/* lessonTitle */}
                    <label className="form-control w-full">
                        <div className="label label-text">Lesson Title</div>
                        <input type="text" placeholder="lessonTitle" className="input input-bordered w-full input-info" {...register("lessonTitle")} />
                        {errors.lessonTitle && <p className="text-red-500">{errors.lessonTitle.message}</p>}
                    </label>

                    {/* Lesson Type Dropdown */}
                    <div className="form-control mb-4">
                        <label className="label">
                            <span className="label-text">Lesson Type</span>
                        </label>
                        <select className="select select-bordered w-full" {...register("lessonType")}>
                            <option value="" disabled>Select lesson type</option>
                            <option value="video">Video</option>
                            <option value="quiz">Quiz</option>
                            <option value="text">Text</option>
                            <option value="file">File</option>
                        </select>
                        {errors.lessonType && <p className="text-red-500 text-sm mt-1">{errors.lessonType.message}</p>}
                    </div>

                    {/* Lesson Main File */}
                    <div className="p-4 border-info rounded-sm border-2">

                        <label className="form-control w-full">
                            <div className="label label-text">File Name</div>
                            <input type="text" placeholder="File Name" className="input input-bordered w-full input-info" {...register("lessonFile.fileName")} />
                            {errors?.lessonFile?.fileName && <p className="text-red-500">{errors?.lessonFile?.fileName?.message}</p>}
                        </label>

                        <label className="form-control w-full">
                            <div className="label label-text">File Title</div>
                            <input type="text" placeholder="File Title" className="input input-bordered w-full input-info" {...register("lessonFile.fileTitle")} />
                            {errors?.lessonFile?.fileTitle && <p className="text-red-500">{errors?.lessonFile?.fileTitle?.message}</p>}
                        </label>

                        <label className="form-control w-full">
                            <div className="label label-text">Description</div>
                            <input type="text" placeholder="Description" className="input input-bordered w-full input-info" {...register("lessonFile.description")} />
                            {errors?.lessonFile?.description && <p className="text-red-500">{errors?.lessonFile?.description?.message}</p>}
                        </label>

                    </div>


                    <div className='flex items-center gap-4'>

                        {/* isFree */}
                        <div className="form-control">
                            <label className="cursor-pointer label">
                                <span className="label-text">Is Free</span>
                                <input type="checkbox" className="checkbox checkbox-primary" {...register("isFree")} />
                            </label>
                        </div>

                    </div>

                    {/* order */}
                    <label className="form-control w-full">
                        <div className="label label-text">Order</div>
                        <input type="number" placeholder="order" className="input input-bordered w-full input-info" {...register("order")} />
                        {errors.order && <p className="text-red-500">{errors.order.message}</p>}
                    </label>


                    {/* lessonLength */}
                    <label className="form-control w-full">
                        <div className="label label-text">Lesson Length</div>
                        <input type="number" placeholder="lessonLength" className="input input-bordered w-full input-info" {...register("lessonLength")} />
                        {errors.lessonLength && <p className="text-red-500">{errors.lessonLength.message}</p>}
                    </label>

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

                    <button type="submit" className="btn btn-primary mt-6">Edit Lesson</button>
                </form>
            </div>
        </div>
    );
}

export default LessonList;


