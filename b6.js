let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let totalReaders = parseInt(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

for (let i = 0; i < totalReaders; i++) {

    let cardId;
    while (true) {
        cardId = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1}:`);

        if (!cardId) {
            alert("Mã thẻ không được để trống!");
            continue;
        }

        if (readerCardIds.includes(cardId)) {
            alert("Mã thẻ đã tồn tại, vui lòng nhập mã khác!");
        } else {
            break;
        }
    }
    readerCardIds.push(cardId);

    let name;
    while (true) {
        name = prompt("Nhập tên bạn đọc:");
        if (!name) {
            alert("Tên không được để trống!");
        } else {
            break;
        }
    }
    readerNames.push(name);

    let books = prompt("Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):");
    borrowedBookCodes.push(books);

    let days;
    while (true) {
        days = parseInt(prompt("Nhập số ngày quá hạn (>=0):"));
        if (isNaN(days) || days < 0) {
            alert("Vui lòng nhập số nguyên >= 0!");
        } else {
            break;
        }
    }
    overdueDays.push(days);
}

let count10 = 0;
let bothJS_PYT = [];
let maxDays = -1;
let maxReader = "";
let count7 = 0;

for (let i = 0; i < totalReaders; i++) {

    if (overdueDays[i] >= 10) {
        count10++;
    }

    let booksArray = borrowedBookCodes[i].split(",");
    let hasJS = false;
    let hasPYT = false;

    for (let book of booksArray) {
        book = book.trim();
        if (book.startsWith("JS")) hasJS = true;
        if (book.startsWith("PYT")) hasPYT = true;
    }

    if (hasJS && hasPYT) {
        bothJS_PYT.push(readerCardIds[i]);
    }

    if (overdueDays[i] > maxDays) {
        maxDays = overdueDays[i];
        maxReader = readerNames[i];
    }

    if (overdueDays[i] >= 7) {
        count7++;
    }
}

console.log(`Tổng số bạn đọc quá hạn ≥ 10 ngày: ${count10}`);

console.log("Các bạn đọc mượn cả sách JS và PYT:");
if (bothJS_PYT.length === 0) {
    console.log("Không có");
} else {
    console.log(bothJS_PYT.join(", "));
}

console.log(`Bạn đọc có số ngày quá hạn cao nhất: ${maxReader} (${maxDays} ngày)`);

if (count7 === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (count7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
