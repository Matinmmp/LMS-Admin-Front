import { useState } from "react"
import { useDispatch } from "react-redux"
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import InputText from "../Input/InputText";
import ErrorText from "../Typography/ErrorText";
import { showNotification } from "../../features/common/headerSlice";
import { CreateBlogCategories } from "../../services/api/blog";


const INITIAL_LEAD_OBJ = {
    name: "",
    slug: ""
}

function AddBlogCatModal({ closeModal }) {
    const dispatch = useDispatch()
    const [avatar, setAvatar] = useState(null);
    const [errorMessage, setErrorMessage] = useState("")
    const [leadObj, setLeadObj] = useState(INITIAL_LEAD_OBJ)
    const queryClient = useQueryClient();

    const postBlogCategory = useMutation({
        mutationFn: (data) => CreateBlogCategories(data),
        onSettled: async () => await queryClient.invalidateQueries({ queryKey: ['categories'] }),
        onSuccess: () => {
            dispatch(showNotification({ message: "New Blog Category Added!", status: 1 }))
            closeModal()
        },
        onError: () => {
            dispatch(showNotification({ message: "error", status: 0 }))
            closeModal();

        },
    })

    const updateFormValue = ({ updateType, value }) => {
        setErrorMessage("")
        setLeadObj({ ...leadObj, [updateType]: value })
    }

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
        <>

            <InputText type="text" defaultValue={leadObj.name} updateType="name" containerStyle="mt-4" labelTitle="name" updateFormValue={updateFormValue} />
            <InputText type="text" defaultValue={leadObj.slug} updateType="slug" containerStyle="mt-4" labelTitle="slug" updateFormValue={updateFormValue} />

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
            <ErrorText styleClass="mt-16">{errorMessage}</ErrorText>
            <div className="modal-action">
                <button className="btn btn-ghost" onClick={() => closeModal()}>Cancel</button>
                <button className="btn btn-primary px-6"
                    onClick={() => postBlogCategory.mutate({ ...leadObj, avatar })}

                >Save</button>
            </div>
        </>
    )
}

export default AddBlogCatModal