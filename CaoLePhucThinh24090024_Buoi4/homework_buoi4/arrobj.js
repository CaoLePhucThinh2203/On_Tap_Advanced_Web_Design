var man = [
    { id: 1, name: "Bộ vest nam xanh", code: "VN0001", price: "250.000", oldPrice: "370.000", image: "images/nam1.png" },
    { id: 2, name: "Set polo quần short", code: "VN0002", price: "398.000", oldPrice: "450.000", image: "images/nam2.png" },
    { id: 3, name: "Quần jean nam", code: "KO0001", price: "300.000", oldPrice: "390.000", image: "images/nam3.png" },
    { id: 4, name: "Sơ mi trắng", code: "US0001", price: "300.000", oldPrice: "390.000", image: "images/nam4.png" }
];

var women = [
    { id: 1, name: "Chân váy xanh rêu", code: "VN0003", price: "250.000", oldPrice: "370.000", image: "images/nu1.png" },
    { id: 2, name: "Váy trắng tay phồng", code: "KO0002", price: "398.000", oldPrice: "450.000", image: "images/nu2.png" },
    { id: 3, name: "Set áo chân váy đen", code: "US0002", price: "300.000", oldPrice: "369.000", image: "images/nu3.png" },
    { id: 4, name: "Đầm trắng", code: "US0003", price: "300.000", oldPrice: "390.000", image: "images/nu4.png" }
];

function listProducts() {
    for (let i = 0; i < man.length; i++) {
        var demo = '<div class="col-lg-3 col-md-6 mb-4">';
        demo += '<div class="card h-100">';
        demo += '<img src="' + man[i].image + '" class="card-img-top">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + man[i].name + ' - ' + man[i].code + '</h5>';
        demo += '<p class="card-text">' + man[i].price + ' vnđ <del class="ml-4">' + man[i].oldPrice + ' vnđ</del></p>';
        demo += '<button type="button" class="btn btn-danger" onclick="order()">Đặt Mua</button>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        document.getElementById("men").innerHTML += demo;
    }

    for (let i = 0; i < women.length; i++) {
        var demo = '<div class="col-lg-3 col-md-6 mb-4">';
        demo += '<div class="card h-100">';
        demo += '<img src="' + women[i].image + '" class="card-img-top">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + women[i].name + ' - ' + women[i].code + '</h5>';
        demo += '<p class="card-text">' + women[i].price + ' vnđ <del class="ml-4">' + women[i].oldPrice + ' vnđ</del></p>';
        demo += '<button type="button" class="btn btn-danger" onclick="order()">Đặt Mua</button>';
        demo += '</div>';
        demo += '</div>';
        demo += '</div>';
        document.getElementById("women").innerHTML += demo;
    }
}

function order() {
    alert("Thank you for your order!");
}