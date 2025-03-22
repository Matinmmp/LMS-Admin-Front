import { setPageTitle } from '../../features/common/headerSlice'
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import TitleCard from "../../components/Cards/TitleCard"
import { MODAL_BODY_TYPES } from '../../utils/globalConstantUtil'
import TrashIcon from '@heroicons/react/24/outline/TrashIcon'
import { openModal } from '../../features/common/modalSlice'
import { DeleteCategory, GetCategories } from '../../services/api/category'
import { useQuery, useMutation, useQueryClient, } from '@tanstack/react-query'
import { GetBlogCategories } from '../../services/api/blog'

const TopSideButtons = () => {

    const dispatch = useDispatch()

    const openAddNewLeadModal = () => {
        dispatch(openModal({ title: "Add New Blog Category", bodyType: MODAL_BODY_TYPES.LEAD_ADD_NEW_BLog_Cat }))
    }

    return (
        <div className="inline-block float-right">
            <button className="btn px-6 btn-sm normal-case btn-primary" onClick={() => openAddNewLeadModal()}>Add New Category Blog</button>
        </div>
    )
}

 


function BlogCategoryPage() {
    const dispatch = useDispatch()

    const queryClient = useQueryClient();
    const categoryQuery = useQuery({ queryKey: ['blogcategories'], queryFn: GetBlogCategories });

    const deleteCategory = useMutation({
        mutationFn: (id) => DeleteCategory(id),
        onSettled: async () => await queryClient.invalidateQueries({ queryKey: ['blogcategories'] })
    })

    useEffect(() => {
        dispatch(setPageTitle({ title: "Blog Category " }))
    }, [])

    const deleteCat = (id) => {
        const con = window.confirm("Do you really want to delete?");
        if (con) deleteCategory.mutate(id)
    }

    return (
        <>

            <TitleCard title="Current Leads" topMargin="mt-2" TopSideButtons={<TopSideButtons />}>

                <div className="overflow-x-auto w-full">
                    <table className="table w-full">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>

                                <th></th>
                            </tr>
                         </thead>
                        <tbody>
                            {
                                categoryQuery?.data?.categories?.map((cat, index) => {
                                    return (
                                        <tr key={index}>
                                            <td className='w-1/2 text-lg'> <img src={cat?.thumbnail?.imageUrl} alt="Avatar" /></td>
                                            <td className='w-1/2 text-lg'>{cat?.name}</td>

                                            <td>
                                                <button className="btn bg-error btn-square btn-ghost" onClick={() => deleteCat(cat?._id)}>
                                                    <TrashIcon className="w-5 text-black" />
                                                </button>
                                            </td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </table>
                </div>
            </TitleCard>
        </>
    )
}

export default BlogCategoryPage