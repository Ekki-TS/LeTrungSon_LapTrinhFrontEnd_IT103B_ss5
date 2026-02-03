let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let n = parseInt(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));

for (let i = 0; i < n; i++) {
    let id = "";
    let name = "";
    let category = "";
    let quantity = -1;

    while (id === "") {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
        if (booksId.includes(id)) {
            alert("Mã sách đã tồn tại, nhập lại!");
            id = "";
        }
    }

    while (name === "") {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    }

    while (category === "") {
        category = prompt(
            `Nhập các thể loại của sách thứ ${i + 1} (cách nhau bởi dấu phẩy):`
        );
    }

    while (quantity < 0 || isNaN(quantity)) {
        quantity = parseInt(
            prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`)
        );
    }

    booksId.push(id);
    booksName.push(name);
    booksCategory.push(category);
    inventoryQuantity.push(quantity);
}

let countLapTrinh = 0;
for (let i = 0; i < booksCategory.length; i++) {
    if (booksCategory[i].toLowerCase().includes("lập trình")) {
        countLapTrinh++;
    }
}

let jsWebIds = [];
for (let i = 0; i < booksCategory.length; i++) {
    let cateLower = booksCategory[i].toLowerCase();
    if (cateLower.includes("javascript") && cateLower.includes("web")) {
        jsWebIds.push(booksId[i]);
    }
}

let minIndex = 0;
for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
        minIndex = i;
    }
}

console.log("Tổng số sách thuộc thể loại 'Lập trình':", countLapTrinh);

console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
for (let i = 0; i < jsWebIds.length; i++) {
    console.log(jsWebIds[i]);
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(
    `Mã sách: ${booksId[minIndex]}, Tên sách: ${booksName[minIndex]}, Tồn kho: ${inventoryQuantity[minIndex]}`
);
