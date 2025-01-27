import { useParams } from "react-router-dom";
import { useState } from "react";
import AddSection from "./AddSection";


function Section() {
    let { id } = useParams();
    const [tab, setTab] = useState(0)


    return (

        <div role="tablist2" className="tabs tabs-lifted">

            <input type="radio" name="my_tabs_3" role="tab" className="tab min-w-max" aria-label="Sections List" defaultChecked onClick={() => setTab(0)} />
            {tab === 0 &&
                <div role="tabpanel" className="tab-content bg-base-100 border-base-300 rounded-box p-6">
                    {/* <EditCourseInfo id={id} /> */}
                    Sections
                </div>}

            <input type="radio" name="my_tabs_3" role="tab" className="tab min-w-max" aria-label="Add Section" onClick={() => setTab(1)} />
            {tab === 1 &&
                <div role="tabpanel" className="tab-content bg-base-100 border-base-300 rounded-box p-6">

                    <AddSection />
                </div>}

        </div>
    );
}

export default Section;




