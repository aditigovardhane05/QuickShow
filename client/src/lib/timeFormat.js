const timeFormat = (minutes)=>{
    const hours = Math.floor(minutes/60)
    const minutesRmainder = minutes%60
    return `${hours}h ${minutesRmainder}m`

}

export default timeFormat