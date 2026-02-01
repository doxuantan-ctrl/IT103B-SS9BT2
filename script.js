let namesStudents = []
let choice 
do {
    choice = +prompt(
        "1.Nhập danh sách sinh viên\n"+
        "2.Hiển thị danh sách sinh viên\n"+
        "3.Tìm sinh viên theo tên\n"+
        "4.Xóa sinh viên khỏi danh sách\n"+
        "5.Thoát")
    switch (choice) {
        case 1:{
            let stocksStudents = +prompt("Nhập vào số lượng sinh viên:")

            for(let i = 1 ; i <= stocksStudents;i++){
                let name = prompt(`Nhập tên sinh viên thứ ${i}`)
                namesStudents.push(name);
            }
            break;
        }

        case 2:{
           namesStudents.forEach((ten, index) =>{
            console.log(`${index + 1} - Tên: ${ten}`);
           })
            
            break;
        }
        case 3:{
            let found = false
            let search = prompt("Nhập tên sinh viên cần tìm:")
            namesStudents.forEach((value, index)=>{
                let keyWork = value.includes(search);
                if (keyWork) {
                    found = true
                }
                return keyWork
            })
            if (!found) {
                console.log("Không tìm thấy tên sinh viên");
                
                
            }else{
                console.log("Tìm thấy tên sinh viên");
                
            }
            
            break;
        }
        case 4: {
            let deleteName = prompt("Nhập tên sinh viên cần xóa:");
            
            // Tìm vị trí của sinh viên đầu tiên có tên khớp với deleteName
            let indexDelete = namesStudents.indexOf(deleteName);

            if (indexDelete !== -1) {
                // Nếu tìm thấy (index khác -1), thực hiện xóa 1 phần tử tại vị trí đó
                namesStudents.splice(indexDelete, 1);
                console.log(`Đã xóa sinh viên: ${deleteName}`);
            } else {
                // Nếu không tìm thấy tên trong mảng
                console.log("Không tìm thấy tên sinh viên này để xóa!");
            }
            break;
        }

        case 5:{
            alert("thoát chương trình!!")
            break;
        }
        default:
            alert("Lựa chọn của bạn không hợp lệ vui lòng chọn lại từ 1-5")
            break;
    }
} while (choice !== 5);