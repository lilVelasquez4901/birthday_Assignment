const DAY_MS  =  24 * 60 * 60 * 1000

export function getBirthday(birthday, now = new Date()){
    const [, month, day] = birthday.date.split('-').map(Number);
    const [hours, minutes] = birthday.time.split(':').map(Number);

    const occurance = (year) => new Date(year, month - 1, day, hours, minutes);

    let target = occurance(now.getFullYear());

    if(now.getTime() >= target.getTime() + DAY_MS) {
        target = occurance(now.getFullYear() + 1);
    }

    const diff = target.getTime() - now.getTime();

    return {
        msLeft: Math.max(diff, 0),
        isToday: diff <= 0 && diff > -DAY_MS
    };
}

export function formatCountdown(ms){
    const totalSeconds = Math.floor(ms/1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const parts = [
        days && `${days}d`,
        hours && `${hours}h`,
        minutes && `${minutes}m`,
        `${seconds}s`,
    ].filter(Boolean);

    return parts.join(' ')
}