import { useState } from "react"
import { useDispatch } from "react-redux"
import InputText from '../../../components/Input/InputText'
import ErrorText from '../../../components/Typography/ErrorText'
import { showNotification } from "../../common/headerSlice"
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CreateCategories, GetCategories } from '../../../services/api/category';

const INITIAL_LEAD_OBJ = {
    name: "",
    parentCategoryId: ""
}

function AddLeadModalBody({ closeModal }) {
    const dispatch = useDispatch()
    const [errorMessage, setErrorMessage] = useState("")
    const [parentCategoryId, setParentCategoryId] = useState("");
    const [leadObj, setLeadObj] = useState(INITIAL_LEAD_OBJ)
    const categoryQuery = useQuery({ queryKey: ['categories'], queryFn: GetCategories });
    const queryClient = useQueryClient();

    const postCategory = useMutation({
        mutationFn: (data) => CreateCategories(data),
        onSettled: async () => await queryClient.invalidateQueries({ queryKey: ['categories'] }),
        onSuccess: () => {
            dispatch(showNotification({ message: "New Category Added!", status: 1 }))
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

    return (
        <>

            <InputText type="text" defaultValue={leadObj.name} updateType="name" containerStyle="mt-4" labelTitle="name" updateFormValue={updateFormValue} />

            <select className="mt-4 select select-primary w-full" updateType="parentCategoryId" onChange={(e) => setParentCategoryId(e.target.value)}>
                <option value={''}>هیچکدام</option>
                {
                    categoryQuery?.data?.categories?.map((cat, index) =>
                        <option key={index} value={cat._id}>{cat?.name}</option>
                    )
                }
            </select>

            <ErrorText styleClass="mt-16">{errorMessage}</ErrorText>
            <div className="modal-action">
                <button className="btn btn-ghost" onClick={() => closeModal()}>Cancel</button>
                <button className="btn btn-primary px-6" onClick={() => postCategory.mutate({ name: leadObj.name, parentCategoryId })}>Save</button>
            </div>
        </>
    )
}

export default AddLeadModalBody