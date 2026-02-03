let booksId = [];
let booksName = [];
let bookStatus = [];

let n = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

for (let i = 0; i < n; i++) {
    let id = "";
    let name = "";
    let statusChoice = 0;

    while (id === "") {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    }

    while (name === "") {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    }

    while (statusChoice < 1 || statusChoice > 3) {
        statusChoice = parseInt(
            prompt(
                `Chọn tình trạng ban đầu:
1. Hỏng nhẹ
2. Hỏng nặng
3. Cần sửa gấp`
            )
        );
    }

    let status = "";
    if (statusChoice === 1) status = "Hỏng nhẹ";
    if (statusChoice === 2) status = "Hỏng nặng";
    if (statusChoice === 3) status = "Cần sửa gấp";

    booksId.push(id);
    booksName.push(name);
    bookStatus.push(status);
}

console.clear();
console.log(`Danh sách hiện tại ${booksId.length} cuốn`);
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
}

let choice;

do {
    choice = parseInt(
        prompt(
            `Bạn muốn làm gì?
1. Sửa tình trạng sách
2. Xóa sách
0. Kết thúc`
        )
    );

    if (choice === 1) {
        let editId = prompt("Nhập mã sách cần sửa:");
        let index = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === editId) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            let newChoice = 0;
            while (newChoice < 1 || newChoice > 5) {
                newChoice = parseInt(
                    prompt(
                        `Chọn tình trạng mới:
1. Hỏng nhẹ
2. Hỏng nặng
3. Cần sửa gấp
4. Đã sửa xong
5. Loại bỏ`
                    )
                );
            }

            if (newChoice === 1) bookStatus[index] = "Hỏng nhẹ";
            if (newChoice === 2) bookStatus[index] = "Hỏng nặng";
            if (newChoice === 3) bookStatus[index] = "Cần sửa gấp";
            if (newChoice === 4) bookStatus[index] = "Đã sửa xong";
            if (newChoice === 5) bookStatus[index] = "Loại bỏ";
        }

        console.clear();
        console.log(`Danh sách hiện tại ${booksId.length} cuốn`);
        for (let i = 0; i < booksId.length; i++) {
            console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
        }
    }

    if (choice === 2) {
        let deleteId = prompt("Nhập mã sách cần xóa:");
        let index = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === deleteId) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            booksId.splice(index, 1);
            booksName.splice(index, 1);
            bookStatus.splice(index, 1);
        }

        console.clear();
        console.log(`Danh sách hiện tại ${booksId.length} cuốn`);
        for (let i = 0; i < booksId.length; i++) {
            console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
        }
    }

} while (choice !== 0);

let fixedCount = 0;
let removedCount = 0;
let remainingCount = 0;

for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") {
        fixedCount++;
    } else if (bookStatus[i] === "Loại bỏ") {
        removedCount++;
    } else {
        remainingCount++;
    }
}

console.log("BÁO CÁO CUỐI NGÀY");
console.log("Tổng số sách còn lại:", remainingCount);
console.log("Số sách đã sửa xong:", fixedCount);
console.log("Số sách loại bỏ:", removedCount);

if (remainingCount > 0) {
    console.log("Danh sách các sách còn lại:");
    let stt = 1;
    for (let i = 0; i < booksId.length; i++) {
        if (
            bookStatus[i] !== "Đã sửa xong" &&
            bookStatus[i] !== "Loại bỏ"
        ) {
            console.log(
                `${stt}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`
            );
            stt++;
        }
    }
} else {
    console.log("Không còn sách nào trong danh sách.");
}
