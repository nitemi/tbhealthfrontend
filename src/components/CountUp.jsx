import React from 'react'
import ReactCountUp from 'react-countup'

const CountUp = ({ start, end, duration = 3 }) => {
    return (
        <ReactCountUp start={start} end={end} duration={duration} separator="," />
    )
}

export default CountUp
