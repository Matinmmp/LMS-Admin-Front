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
    const academyQuery = useQuery({ queryKey: ['academies'], queryFn: GetAcademies });

    const [trans, setTrans] = useState(RECENT_TRANSACTIONS)

    useEffect(() => {
        dispatch(setPageTitle({ title: "Academies" }))
    }, [])

    const removeFilter = () => {
        setTrans(academyQuery?.data?.academies);
    }

    const applyFilter = (params) => {
        let filteredTransactions = academyQuery?.data?.acadmeies?.filter((t) => { return t?.location == params })
        setTrans(filteredTransactions)
    }

    // Search according to name
    const applySearch = (value) => {
        let filteredTransactions = academyQuery?.data?.acadmeies?.filter((t) => {
            return t.engName.toLowerCase().includes(value.toLowerCase()) || t.engName.toLowerCase().includes(value.toLowerCase())
        })
        setTrans(filteredTransactions)
    }

    useEffect(() => {
        if (academyQuery?.data?.academies?.length && academyQuery.isSuccess) {
            setTrans(academyQuery?.data?.academies)

        }
    }, [academyQuery.isLoading])

    const queryClient = useQueryClient();

    const deleteAcademy = useMutation({
        mutationFn: (id) => DeleteAcademy(id),
        onSuccess: async () => await queryClient.invalidateQueries({ queryKey: ['academies'] })
    })

    const deleteAc = (id) => {
        const con = window.confirm("Do you really want to delete?");
        if (con)
            deleteAcademy.mutate(id)
    }

    return (
        <TitleCard title="Recent Transactions" topMargin="mt-2" TopSideButtons={<TopSideButtons applySearch={applySearch} applyFilter={applyFilter} removeFilter={removeFilter} />}>

            {/* Team Member list in table format loaded constant */}
            <div className="overflow-x-auto w-full">
                <table className="table w-full">
                    <thead>
                        <tr>
                            <th>Eng Name</th>
                            <th>Fa Name</th>
                            <th>rating</th>
                            <th>Total Students</th>
                            <th>Total Teahchers</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            trans?.map((acadmey, index) => {
                                return (
                                    <tr key={index}>
                                        <td>
                                            {acadmey?.engName}
                                        </td>
                                        <td>
                                            {acadmey?.faName}
                                        </td>
                                        <td>
                                            {acadmey?.rating}
                                        </td>
                                        <td>
                                            {acadmey?.totalStudents}
                                        </td>
                                        <td>
                                            {acadmey?.totalTeachers}
                                        </td>
                                        <td>
                                            <button className="btn bg-error btn-square btn-ghost" onClick={() => deleteAc(acadmey?._id)}>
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