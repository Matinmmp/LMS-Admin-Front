import { useParams } from "react-router-dom";
import { useState } from "react";
import SectionList from "./LessonList";
import AddLesson from "./AddLesson";


function Lesson() {
    let { id } = useParams();
    const [tab, setTab] = useState(0)


    return (

        <div role="tablist2" className="tabs tabs-lifted ">

            <input type="radio" name="my_tabs_3" role="tab" className="tab min-w-max" aria-label="Lessons List" defaultChecked onClick={() => setTab(0)} />
            {tab === 0 &&
                <div role="tabpanel" className="tab-content bg-base-100 border-base-300 rounded-box p-6 px-2">
                    <SectionList id={id} />
                    
                </div>}

            <input type="radio" name="my_tabs_3" role="tab" className="tab min-w-max" aria-label="Add Lesson" onClick={() => setTab(1)} />
            {tab === 1 &&
                <div role="tabpanel" className="tab-content bg-base-100 border-base-300 rounded-box p-6 px-2">

                    <AddLesson id={id} />
                </div>}

        </div>
    );
}

export default Lesson;




