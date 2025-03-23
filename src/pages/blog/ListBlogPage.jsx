import { setPageTitle } from '../../features/common/headerSlice';
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import TitleCard from "../../components/Cards/TitleCard"
import { RECENT_TRANSACTIONS } from "../../utils/dummyData"
import FunnelIcon from '@heroicons/react/24/outline/FunnelIcon'
import XMarkIcon from '@heroicons/react/24/outline/XMarkIcon'
import SearchBar from "../../components/Input/SearchBar"
import { DeleteAcademy, GetAcademies } from '../../services/api/academy';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import TrashIcon from '@heroicons/react/24/outline/TrashIcon';
import { Link } from 'react-router-dom';
import { GetBlogs } from '../../services/api/blog';

const TopSideButtons = ({ removeFilter, applySearch }) => {

    const [filterParam, setFilterParam] = useState("")
    const [searchText, setSearchText] = useState("")
    const removeAppliedFilter = () => {
        removeFilter()
        setFilterParam("")
        setSearchText("")
    }

    useEffect(() => {
        if (searchText == "") {
            removeAppliedFilter()
        } else {
            applySearch(searchText)
        }
    }, [searchText])

    return (
        <div className="inline-block float-right">
            <SearchBar searchText={searchText} styleClass="mr-4" setSearchText={setSearchText} />
            {filterParam != "" && <button onClick={() => removeAppliedFilter()} className="btn btn-xs mr-2 btn-active btn-ghost normal-case">{filterParam}<XMarkIcon className="w-4 ml-2" /></button>}
            <div className="dropdown dropdown-bottom dropdown-end">
                <label tabIndex={0} className="btn btn-sm btn-outline"><FunnelIcon className="w-5 mr-2" />Filter</label>

            </div>
        </div>
    )
}

function ListBlogPage() {
    const dispatch = useDispatch()
    const blogQuery = useQuery({ queryKey: ['blogs'], queryFn: GetBlogs });

    const [trans, setTrans] = useState(RECENT_TRANSACTIONS)

    useEffect(() => {
        dispatch(setPageTitle({ title: "Blogs" }))
    }, [])

    const removeFilter = () => {
        setTrans(blogQuery?.data?.blogs);
    }

    // Search according to name
    const applySearch = (value) => {
        let filteredTransactions = blogQuery?.data?.blogs?.filter((t) => {
            return t.name.toLowerCase().includes(value.toLowerCase()) || t.name.toLowerCase().includes(value.toLowerCase())
        })
        setTrans(filteredTransactions)
    }

    useEffect(() => {
        if (blogQuery?.data?.blogs?.length && blogQuery.isSuccess) {
            setTrans(blogQuery?.data?.blogs)

        }
    }, [blogQuery.isLoading])

    const queryClient = useQueryClient();

    const deleteAcademy = useMutation({
        mutationFn: (id) => DeleteAcademy(id),
        onSuccess: async () => await queryClient.invalidateQueries({ queryKey: ['blogs'] })
    })

    const deleteAc = (id) => {
        const con = window.confirm("Do you really want to delete?");
        if (con)
            deleteAcademy.mutate(id)
    }

    return (
        <TitleCard title="Blogs" topMargin="mt-2" TopSideButtons={<TopSideButtons applySearch={applySearch} removeFilter={removeFilter} />}>

            {/* Team Member list in table format loaded constant */}
            <div className="overflow-x-auto w-full">
                <table className="table w-full">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Slug</th>
                            <th>Views</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            trans?.map((blog, index) => {
                                return (
                                    <tr key={index}>
                                        <td>
                                            <Link to={`/app/blog/edit/${blog?._id}`} className="flex items-center space-x-3">
                                                <div className="avatar">
                                                    <div className="mask  w-24 h-16">
                                                        <img src={blog?.thumbnail?.imageUrl} alt="Avatar" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-bold">{blog?.name}</div>
                                                </div>
                                            </Link>
                                        </td>
                                        <td>
                                            {blog?.slug}
                                        </td>
                                        <td>
                                            {blog?.views}
                                        </td>
                                        

                                        <td>
                                            <button className="btn bg-error btn-square btn-ghost" onClick={() => deleteAc(blog?._id)}>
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
    )
}

export default ListBlogPage