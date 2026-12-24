//delivery.js არის საიტი, რომლიდანაც შესაძლებელია მეორადი 90იანების ვინტაჟური ტანსაცმლის გამოწერა
/*Rules: ტანსაცმლის გამოწერა შესაძლებელია საქართველოში არსებული ონლაინ მაღაზიებიდან. თუ მომხმარებელი იყიდის 
100 ლარზე მეტი ოდენობის პროდუქტს და ამავდროულად მემბერია, მიიღებს 30%იან ქეშბექს; თუ მხოლოდ მემბერია მიიღებს 
შესაბამის ფასდაკლებას; თუ ან 100 ლარზე მეტის პროდუქტს შეიძენს ან მემბერია მიიღებს უფასო მიწოდებას; დანარჩენ შემთხვევებში
იმოქმედებს სტანდარტული მიწოდების ფასი*/

//data
const orderPrice = 123
const distanceKm = 13
const isMember = false

//calculation
const serviceFee = orderPrice * 0.1
const pricePerKm = 1.5
const standartDeliveryFee = serviceFee + distanceKm * pricePerKm

//decision
let discount = '-10%'
let decision = ''
if(orderPrice >= 100 && isMember){
decision = "30% cashback"
}else if(isMember){
    decision = discount
}else if(orderPrice >= 100 || isMember){
    decision = "freeDelivery"
}else{
    decision = standartDeliveryFee
}

let totalPrice = orderPrice + standartDeliveryFee
let finalPrice = ''
if(decision === "30% cashback"){
    finalPrice = totalPrice * 0.3
}else if(decision === discount){
    finalPrice = totalPrice - discount
}else if(decision === "freeDelivery"){
    finalPrice = totalPrice - standartDeliveryFee
}else{
    finalPrice = totalPrice
}
   
//result
console.log(`საბოლოო ფასი შეადგენს ${finalPrice} ლარს.`)
