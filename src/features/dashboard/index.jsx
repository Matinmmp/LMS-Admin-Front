import DashboardStats from './components/DashboardStats'
import AmountStats from './components/AmountStats'
import PageStats from './components/PageStats'

import UserGroupIcon from '@heroicons/react/24/outline/UserGroupIcon'
import UsersIcon from '@heroicons/react/24/outline/UsersIcon'
import CircleStackIcon from '@heroicons/react/24/outline/CircleStackIcon'
import CreditCardIcon from '@heroicons/react/24/outline/CreditCardIcon'
import UserChannels from './components/UserChannels'
import LineChart from './components/LineChart'
import BarChart from './components/BarChart'
import DashboardTopBar from './components/DashboardTopBar'
import { useDispatch } from 'react-redux'
import { showNotification } from '../common/headerSlice'
import DoughnutChart from './components/DoughnutChart'
import { useState } from 'react'
import { updateCourseRatings, updateAcademyRatings, updateTeacherRatings, updateCourseDetails } from '../../services/api/dashboard';
import { useMutation } from '@tanstack/react-query';




function Dashboard() {


    const updateCourseRatingsMutation = useMutation({
        mutationFn: () => updateCourseRatings(),

        onSuccess: async () => {
            dispatch(showNotification({ message: "Updated", status: 1 }));
        },
        onError: () => {
            dispatch(showNotification({ message: "Error", status: 0 }))
        }
    })

    const updateAcademyRatingsMutation = useMutation({
        mutationFn: () => updateAcademyRatings(),

        onSuccess: async () => {
            dispatch(showNotification({ message: "Updated", status: 1 }));
        },
        onError: () => {
            dispatch(showNotification({ message: "Error", status: 0 }))
        }
    })

    const updateTeacherRatingsMutation = useMutation({
        mutationFn: () => updateTeacherRatings(),

        onSuccess: async () => {
            dispatch(showNotification({ message: "Updated", status: 1 }));
        },
        onError: () => {
            dispatch(showNotification({ message: "Error", status: 0 }))
        }
    })

    const updateCourseDetailsMutation = useMutation({
        mutationFn: () => updateCourseDetails(),

        onSuccess: async () => {
            dispatch(showNotification({ message: "Updated", status: 1 }));
        },
        onError: () => {
            dispatch(showNotification({ message: "Error", status: 0 }))
        }
    })


    const dispatch = useDispatch()


    const updateDashboardPeriod = (newRange) => {
        dispatch(showNotification({ message: `Period updated to ${newRange.startDate} to ${newRange.endDate}`, status: 1 }))
    }

    return (
        <>


            <div className='my-8 mb-16 flex flex-col gap-4'>
                <button onClick={() => updateCourseRatingsMutation.mutate()} className='btn btn-primary'>Update Course Ratings</button>
                <button onClick={() => updateAcademyRatingsMutation.mutate()} className='btn btn-primary'>Update Academy Ratings</button>
                <button onClick={() => updateTeacherRatingsMutation.mutate()} className='btn btn-primary'>Update Teacher Ratings</button>
                <button onClick={() => updateCourseDetailsMutation.mutate()} className='btn btn-primary'>Update Course Details</button>

            </div>
            {/** ---------------------- Select Period Content ------------------------- */}
            <DashboardTopBar updateDashboardPeriod={updateDashboardPeriod} />

            {/** ---------------------- Different stats content 1 ------------------------- */}
            {/* <div className="grid lg:grid-cols-4 mt-2 md:grid-cols-2 grid-cols-1 gap-6">
                {
                    statsData.map((d, k) => {
                        return (
                            <DashboardStats key={k} {...d} colorIndex={k}/>
                        )
                    })
                }
            </div> */}

            {/** ---------------------- Different charts ------------------------- */}
            <div className="grid lg:grid-cols-2 mt-4 grid-cols-1 gap-6">
                <LineChart />
                <BarChart />
            </div>

            {/** ---------------------- Different stats content 2 ------------------------- */}

            <div className="grid lg:grid-cols-2 mt-10 grid-cols-1 gap-6">
                <AmountStats />
                <PageStats />
            </div>

            {/** ---------------------- User source channels table  ------------------------- */}

            <div className="grid lg:grid-cols-2 mt-4 grid-cols-1 gap-6">
                <UserChannels />
                <DoughnutChart />
            </div>
        </>
    )
}

export default Dashboard