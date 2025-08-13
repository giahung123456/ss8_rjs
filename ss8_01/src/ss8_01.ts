
enum WeekDays {
  Monday = "Thứ Hai",
  Tuesday = "Thứ Ba",
  Wednesday = "Thứ Tư",
  Thursday = "Thứ Năm",
  Friday = "Thứ Sáu",
  Saturday = "Thứ Bảy",
  Sunday = "Chủ Nhật"
}


function printWeekDays<T extends object>(enumObj: T) {
  const values = Object.values(enumObj);
  values.forEach((day) => console.log(day));
}


printWeekDays(WeekDays);
