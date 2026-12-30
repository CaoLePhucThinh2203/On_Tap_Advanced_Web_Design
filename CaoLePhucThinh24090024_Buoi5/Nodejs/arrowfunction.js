const hello = (name, message) => {
    console.log("Chao" + " " + name + ", " + message);
};   
hello("Phuc Thinh", "Merry Christmas");


const dientichHCN = (dai, rong) => {
    let dt = dai * rong;
    return dt;
}
console.log(dientichHCN(10, 5));


const dientichHCNcach2 = () => {
    let dai = 10;
    let rong = 5;
    let dt = dai * rong;
    console.log(dt);
}
dientichHCNcach2();