import { useQuery } from "@tanstack/react-query";
import { EditSectionByCourseId, GetSectionByCourseId } from "../../../services/api/course";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { setPageTitle, showNotification } from "../../../features/common/headerSlice";
import { AddSection as AddSectionFun } from '../../../services/api/course'


const schema = yup.object({
    sectionName: yup.string().required("sectionName is required"),//
    totalLessons: yup.number(),
    totalLength: yup.number(),
    order: yup.number(),//
    info: yup.string(),//
    warning: yup.string(),//
    error: yup.string(),//
    isFree: yup.boolean().notRequired(),//

}).required();

function SectionList({ id }) {
    const { register, control, handleSubmit, formState: { errors }, setValue } = useForm({ resolver: yupResolver(schema) });
    const dispatch = useDispatch();
    const queryClient = useQueryClient();

    const [active, setActive] = useState(0)
    const [section, setSection] = useState(null);
    const sectionQuery = useQuery({ queryKey: ['sections'], queryFn: () => GetSectionByCourseId(id) });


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

    const [files, setFiles] = useState([{ fileTitle: '', fileName: '' }])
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

    const editSection = useMutation({
        mutationFn: (data) => EditSectionByCourseId(data),

        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['sections'] })
            dispatch(showNotification({ message: "Section Edited", status: 1 }));
        },
        onError: (e) => {
            console.log(e)
            dispatch(showNotification({ message: "Error", status: 0 }))
        }
    })

    useEffect(() => {
        dispatch(setPageTitle({ title: "Add Section" }));
    }, [dispatch]);

    const onSubmit = (data) => {
        // console.log({ ...data, links, files, sectionId : section?._id, courseId: id });
        editSection.mutate({ ...data, sectionLinks:links, sectionFiles:files, sectionId : section?._id, courseId: id });
    };

    useEffect(() => {
        if (!sectionQuery?.isLoading || sectionQuery?.isSuccess || !sectionQuery?.data?.sections?.length) {
            const section = sectionQuery?.data?.sections[active];
            setSection(section)
            setValue('error', section?.error)
            setValue('info', section?.info)
            setValue('warning', section?.warning)
            setValue('isFree', section?.isFree)
            setValue('order', section?.order)
            setValue('sectionName', section?.sectionName)
            setValue('totalLength', section?.totalLength)
            setValue('totalLessons', section?.totalLessons)

            setLinks(section?.sectionLinks)
            setFiles(section?.sectionFiles)
        }
    }, [active, sectionQuery?.isLoading])

    return (

        <div className="flex gap-4">
            <ul className="menu flex flex-col !flex-nowrap bg-base-200 min-w-[25rem] max-h-[30rem] overflow-y-scroll p-4 rounded-md">
                {
                    sectionQuery?.data?.sections?.map((section, index) =>
                        <li key={index} onClick={() => setActive(index)}>
                            <a className={`${index === active ? 'active' : ''} flex`}>
                                <span className="badge badge-primary p-2">
                                    {index + 1}
                                </span>
                                <p>{section?.sectionName}</p>
                            </a>
                        </li>
                    )
                }
            </ul>
            <div className="w-full">
                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
                    {/* sectionName */}
                    <label className="form-control w-full">
                        <div className="label label-text">Section Name</div>
                        <input type="text" placeholder="sectionName" className="input input-bordered w-full input-info" {...register("sectionName")} />
                        {errors.sectionName && <p className="text-red-500">{errors.sectionName.message}</p>}
                    </label>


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


                    {/* totalLength */}
                    <label className="form-control w-full">
                        <div className="label label-text">Total Length</div>
                        <input type="number" placeholder="totalLength" className="input input-bordered w-full input-info" {...register("totalLength")} />
                        {errors.totalLength && <p className="text-red-500">{errors.totalLength.message}</p>}
                    </label>

                    {/* totalLessons */}
                    <label className="form-control w-full">
                        <div className="label label-text">Total Lessons</div>
                        <input type="number" placeholder="totalLessons" className="input input-bordered w-full input-info" {...register("totalLessons")} />
                        {errors.totalLessons && <p className="text-red-500">{errors.totalLessons.message}</p>}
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

                    <button type="submit" className="btn btn-primary mt-6">Edit</button>
                </form>
            </div>


        </div>
    );
}

export default SectionList;


