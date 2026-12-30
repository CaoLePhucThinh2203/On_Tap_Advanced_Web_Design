const dientichHCN = () => {
    let dai = document.getElementById("dai").value;
    let rong = document.getElementById("rong").value;
    let dt = dai * rong;
    document.getElementById("kq").innerText = "Diện tích: " + dt; // `Dien tich: ${dt}`;
}