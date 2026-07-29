/**
 * A software company records daily employee attendance. 
 * Every attendance record stores the employee's ID, employee name, date, check-in time, check-out time, 
 * total working hours, and whether the employee was present on that day.
 * 
 * Task:
 * 1. Define a proper type for the attendance information.
 * 2. Implement a type that you defined on 3 attendance data.
 * 
 * display the attendance data using console.log.
 */

type attendance = {
    id : number;
    name : string;
    date : Date;
    checkIn : string;
    checkOut : string;
    totalWorkingHours : number;
    present : boolean;
};

const attendance: attendance[] = [
{
    id : 101,
    name : "Deafi Putri", 
    date : new Date ("2026-07-26"),
    checkIn : "06:00",
    checkOut : "15:59",
    totalWorkingHours : 8,
    present : true
},
{
    id : 102,
    name : "Joko Dodowi", 
    date : new Date ("2026-07-26"),
    checkIn : "05:38",
    checkOut : "16:19",
    totalWorkingHours : 8,
    present : true
},
{
    id : 102,
    name : "Praowo tisubian", 
    date : new Date ("2026-07-26"),
    checkIn : "05:51",
    checkOut : "16:23",
    totalWorkingHours : 8,
    present : true
},
];

console.log(attendance);