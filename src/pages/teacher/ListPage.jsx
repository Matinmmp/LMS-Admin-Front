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
import { DeleteTeacher, EditTeacherAcademyList, GetTeachers } from '../../services/api/teacher';

const TopSideButtons = ({ removeFilter, applyFilter, applySearch }) => {

    const [filterParam, setFilterParam] = useState("")
    const [searchText, setSearchText] = useState("")
    const locationFilters = ["Paris", "London", "Canada", "Peru", "Tokyo"]

    const showFiltersAndApply = (params) => {
        applyFilter(params)
        setFilterParam(params)
    }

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
                <ul tabIndex={0} className="dropdown-content menu p-2 text-sm shadow bg-base-100 rounded-box w-52">
                    {
                        locationFilters.map((l, k) => {
                            return <li key={k}><a onClick={() => showFiltersAndApply(l)}>{l}</a></li>
                        })
                    }
                    <div className="divider mt-0 mb-0"></div>
                    <li><a onClick={() => removeAppliedFilter()}>Remove Filter</a></li>
                </ul>
            </div>
        </div>
    )
}

function ListPage() {
    const dispatch = useDispatch()
    const teacherQuery = useQuery({ queryKey: ['teachers'], queryFn: GetTeachers });
    const academyQuery = useQuery({ queryKey: ['academies'], queryFn: GetAcademies });

    const [trans, setTrans] = useState(RECENT_TRANSACTIONS)

    useEffect(() => {
        dispatch(setPageTitle({ title: "Teachers" }))
    }, [])

    const removeFilter = () => {
        setTrans(teacherQuery?.data?.teachers);
    }

    const applyFilter = (params) => {
        let filteredTransactions = teacherQuery?.data?.teachers?.filter((t) => { return t?.location == params })
        setTrans(filteredTransactions)
    }

    // Search according to name
    const applySearch = (value) => {
        let filteredTransactions = teacherQuery?.data?.teachers?.filter((t) => {
            return t.engName.toLowerCase().includes(value.toLowerCase()) || t.engName.toLowerCase().includes(value.toLowerCase())
        })
        setTrans(filteredTransactions)
    }

    useEffect(() => {
        if (teacherQuery?.data?.teachers?.length && teacherQuery.isSuccess) {
            setTrans(teacherQuery?.data?.teachers)

        }
    }, [teacherQuery.isLoading])

    const queryClient = useQueryClient();

    const deleteTeacher = useMutation({
        mutationFn: (id) => DeleteTeacher(id),
        onSuccess: async () => await queryClient.invalidateQueries({ queryKey: ['teachers'] })
    })

    const deleteTeach = (id) => {
        const con = window.confirm("Do you really want to delete?");
        if (con)
            deleteTeacher.mutate(id)
    }

    return (
        <TitleCard title="Recent Transactions" topMargin="mt-2" TopSideButtons={<TopSideButtons applySearch={applySearch} applyFilter={applyFilter} removeFilter={removeFilter} />}>

            {/* Team Member list in table format loaded constant */}
            <div className="overflow-x-auto w-full min-h-screen">
                <table className="table w-full h-full">
                    <thead>
                        <tr>
                            <th>Eng Name</th>
                            <th>Fa Name</th>
                            <th>rating</th>
                            <th>Total Students</th>
                            {/* <th>Total Academies</th> */}
                            <th>academies</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            trans?.map((teacher, index) => {
                                return (
                                    <tr key={index}>
                                        <td>
                                            {teacher?.engName}
                                        </td>
                                        <td>
                                            {teacher?.faName}
                                        </td>
                                        <td>
                                            {teacher?.rating}
                                        </td>
                                        <td>
                                            {teacher?.totalStudents}
                                        </td>
                                        <td>
                                            <div className="dropdown dropdown-left">
                                                <div tabIndex={0} role="button" className="btn m-1">Click</div>
                                                <div
                                                    tabIndex={0}
                                                    className="dropdown-content card card-compact bg-accent text-primary-content z-[1] w-64 shadow">
                                                    <div className="card-body">
                                                        <h3 className="card-title">{teacher?.engName}</h3>
                                                        {<Drop teacher={teacher} academies={academyQuery?.data?.academies} />}


                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        {/* <td>
                                            {acadmey?.totalAcademies}
                                        </td> */}
                                        <td>
                                            <button className="btn bg-error btn-square btn-ghost" onClick={() => deleteTeach(teacher?._id)}>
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

const Drop = ({ teacher, academies }) => {
    const [selectedAcademies, setSelectedAcademies] = useState([...teacher?.academies?.map((item) => item?._id) || []])

    const editTeacherAcademies = useMutation({
        mutationFn: (data) => EditTeacherAcademyList(data.id, data.academiesId),
        onSettled: async () => await queryClient.invalidateQueries({ queryKey: ['teachers'] })
    })

    const queryClient = useQueryClient();

    const handleAddAcademy = (id) => {
        const set = new Set(selectedAcademies);
        if (set.has(id)) set.delete(id)
        else set.add(id)
        setSelectedAcademies(Array.from(set))
    }

    const handleEdit = async () => {
        await editTeacherAcademies.mutate({ id: teacher._id, academiesId: selectedAcademies })

    }
    return (
        <div className='mt-4'>
            <div>
                {
                    academies?.map((item, index) =>
                        <div onClick={() => handleAddAcademy(item._id)} key={index} className="flex items-center justify-between gap-2">
                            <div className="avatar">
                                <div className="mask mask-squircle w-8">
                                    <img src={item.avatar.imageUrl} />
                                </div>
                            </div>
                            <p className="w-full text-sm text-left">{item.engName}</p>
                            <input type="checkbox" checked={selectedAcademies.includes(item._id)} className="checkbox-info checkbox-lg" />

                        </div>)
                }
            </div>

            <button className="mt-6 btn w-full" onClick={() => handleEdit()}>
                OK
            </button>

        </div>
    )
}