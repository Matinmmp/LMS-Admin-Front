import { useDispatch } from "react-redux";
import { Controller } from "react-hook-form";
import EditCourseInfo from "../../components/Course/EditCourseInfo";
import { useParams } from "react-router-dom";
import { useState } from "react";
import Section from "../../components/Course/Section/Section";
import Lesson from "../../components/Course/Lesson/Lesson";


function EditBlogPage() {
    let { id } = useParams();
    const [tab, setTab] = useState(0)
    const dispatch = useDispatch();


    return (
        <div >
            <div role="tablist" className="tabs tabs-lifted">

                <input type="radio" name="my_tabs_2" role="tab" className="tab min-w-max" aria-label="Course Info" defaultChecked onClick={() => setTab(0)} />
                {tab === 0 &&
                    <div role="tabpanel" className="tab-content bg-base-100 border-base-300 rounded-box p-6">
                        <EditCourseInfo id={id} />
                    </div>}

                <input type="radio" name="my_tabs_2" role="tab" className="tab min-w-max" aria-label="Sections" onClick={() => setTab(1)} />
                {tab === 1 &&
                    <div role="tabpanel" className="tab-content bg-base-100 border-base-300 rounded-box p-6 px-2">
                        <Section />
                    </div>}

                <input type="radio" name="my_tabs_2" role="tab" className="tab min-w-max" aria-label="Lessons" onClick={() => setTab(2)} />
                {tab === 2 &&
                    <div role="tabpanel" className="tab-content bg-base-100 border-base-300 rounded-box p-6">
                        <Lesson id={id} />
                    </div>}

            </div>
        </div>
    );
}

export default EditBlogPage;




