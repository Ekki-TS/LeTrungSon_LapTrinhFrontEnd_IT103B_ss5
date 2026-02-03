let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let choice;

do {
    choice = parseInt(
        prompt(
            `=== QUẢN LÝ THƯ VIỆN 4.0 ===
1. Xem danh sách
2. Thêm sách
3. Mượn sách (Xóa)
4. Cập nhật tên sách 
5. Sắp xếp A-Z
0. Thoát
Nhập lựa chọn của bạn:`
        )
    );

    switch (choice) {
        case 1:
            console.clear();
            console.log(`Danh sách hiện tại (${books.length} cuốn):`);
            for (let i = 0; i < books.length; i++) {
                console.log(`Sách thứ ${i + 1}: ${books[i]}`);
            }
            break;

        case 2:
            let newBook = "";
            while (newBook === "") {
                newBook = prompt("Nhập tên sách mới:");
            }
            books.push(newBook);
            alert("Đã thêm thành công");
            break;

        case 3:
            let borrowBook = prompt("Nhập tên sách muốn mượn:");
            let indexBorrow = books.indexOf(borrowBook);

            if (indexBorrow === -1) {
                console.log(` Lỗi: Không tìm thấy sách ${borrowBook}!`);
            } else {
                books.splice(indexBorrow, 1);
                alert(` Đã cho mượn cuốn '${borrowBook}'.`);
            }
            break;

        case 4:
            let oldName = prompt("Nhập tên sách cần sửa:");
            let indexEdit = books.indexOf(oldName);

            if (indexEdit === -1) {
                console.log(" Không tìm thấy sách cần sửa!");
            } else {
                let newName = "";
                while (newName === "") {
                    newName = prompt("Nhập tên sách mới:");
                }
                books[indexEdit] = newName;
                console.log(" Cập nhật sách thành công!");
            }
            break;

        case 5:
            books.sort();
            console.log(" Danh sách sau khi sắp xếp A-Z:");
            for (let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;

        case 0:
            console.log("Đã thoát chương trình.");
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
    }

} while (choice !== 0);
