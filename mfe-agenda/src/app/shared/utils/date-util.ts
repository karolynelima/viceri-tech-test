export class DateUtils {

static getWeekNumber(date:Date){
 const dia = date.getDate();
    const primeiroDia = new Date(date.getFullYear(), date.getMonth(),1).getDay();
    return Math.ceil((dia + primeiroDia) / 7);
}

static isSameCalendarDay(a: Date, b: Date): boolean {
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

static addDays(date: Date, days: number): Date {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
}

}
