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
import { GetCourses } from '../../services/api/course';
import { Link } from 'react-router-dom';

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

function ListPage() {
    const dispatch = useDispatch()
    const courseQuery = useQuery({ queryKey: ['courses'], queryFn: GetCourses });

    const [trans, setTrans] = useState(RECENT_TRANSACTIONS)

    useEffect(() => {
        dispatch(setPageTitle({ title: "Courses" }))
    }, [])

    const removeFilter = () => {
        setTrans(courseQuery?.data?.courses);
    }

    // Search according to name
    const applySearch = (value) => {
        let filteredTransactions = courseQuery?.data?.courses?.filter((t) => {
            return t.name.toLowerCase().includes(value.toLowerCase()) || t.name.toLowerCase().includes(value.toLowerCase())
        })
        setTrans(filteredTransactions)
    }

    useEffect(() => {
        if (courseQuery?.data?.courses?.length && courseQuery.isSuccess) {
            setTrans(courseQuery?.data?.courses)

        }
    }, [courseQuery.isLoading])

    const queryClient = useQueryClient();

    const deleteAcademy = useMutation({
        mutationFn: (id) => DeleteAcademy(id),
        onSuccess: async () => await queryClient.invalidateQueries({ queryKey: ['courses'] })
    })

    const deleteAc = (id) => {
        const con = window.confirm("Do you really want to delete?");
        if (con)
            deleteAcademy.mutate(id)
    }

    return (
        <TitleCard title="Courses" topMargin="mt-2" TopSideButtons={<TopSideButtons applySearch={applySearch} removeFilter={removeFilter} />}>

            {/* Team Member list in table format loaded constant */}
            <div className="overflow-x-auto w-full">
                <table className="table w-full">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Folder Name</th>
                            <th>Total Lessons</th>
                            <th>rating</th>
                            <th>Total Purchesed</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            trans?.map((course, index) => {
                                return (
                                    <tr key={index}>
                                        <td>
                                            <Link to={`/app/courses/edit/${course?._id}`} className="flex items-center space-x-3">
                                                <div className="avatar">
                                                    <div className="mask  w-24 h-16">
                                                        <img src={course?.thumbnail?.imageUrl} alt="Avatar" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-bold">{course?.name}</div>
                                                </div>
                                            </Link>
                                        </td>
                                        <td>
                                            {course?.folderName}
                                        </td>
                                        <td>
                                            {course?.totalLessons}
                                        </td>
                                        <td>
                                            {course?.rating}
                                        </td>
                                        <td>
                                            {course?.purchased}
                                        </td>
                                        

                                        <td>
                                            <button className="btn bg-error btn-square btn-ghost" onClick={() => deleteAc(course?._id)}>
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

export default ListPage