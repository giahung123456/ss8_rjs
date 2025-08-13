// Hàm generic sử dụng điều kiện
function conditionalPrint<T>(condition: T): void {
    if (Boolean(condition)) {
        console.log("Xin chào");
    } else {
        console.log("Tạm biệt");
    }
}


conditionalPrint<boolean>(true);  
conditionalPrint<boolean>(false);


conditionalPrint<number>(1);      
conditionalPrint<number>(0);      
conditionalPrint<string>("");     
conditionalPrint<string>("hello");