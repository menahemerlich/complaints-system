import React from 'react';

function ButtonSearch({
    status,
    data,
    setData,
    activeStatus,
    setActiveStatus
}) {

    function checkStatus(status, data) {

        if (status === 'הכל') {
            return data;
        }

        return data.filter(person => person.category === status);
    }

    const isActive = status === activeStatus;

    return (
        <button
            className={isActive ? 'filter-btn active' : 'filter-btn'}

            onClick={() => {
                setActiveStatus(status);
                setData(checkStatus(status, data));
            }}
        >
            {status}
        </button>
    );
}


export default ButtonSearch;
