import React from "react"; 

export default function PaginationButtons({ page, onPrev, onNext }) {
    return (
        <div style={{marginTop:20 }}>
            <button onClick={onPrev} disabled={page === 1}>
                Previous
            </button>
            <button onClick={onNext} style={{marginLeft:10}}>
                Next
            </button>
        </div>
    );
}