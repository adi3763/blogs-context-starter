import { useContext } from "react"
import { AppContext } from "../context/AppContext"
import './Footer.css';

export default function Footer(){
    const {page,totalPages, handelPages} = useContext(AppContext);

    return(
        <div className="footer">


        <div className="left-side">
                  { page > 1 &&
            (<button 
            className='btn'
            onClick={() => handelPages(page-1)}>
                Previous
            </button>)
        }

        {
            page < totalPages &&
            (
                <button className="btn" onClick={()=>{handelPages(page+1)}}>Next</button>
            )
        }
        </div>

        <div className="right-side">
                    <p className='font-bold text-sm'>
            Page {page} of {totalPages}
        </p>
        </div>

        </div>

    )
}