class Sale{
    constructor(id,img,title,sale){
        this.id=id
        this.img=img
        this.title=title
        this.sale=sale
    }
    showSale(){
        return `
        <div class="bg-gray-800 px-7 py-8 shadow-[0_4px_12px_-5px_rgba(0,0,0,0.4)] w-full max-w-sm overflow-hidden mx-auto mt-4">
          <div class="flex flex-col items-center">
            <img src="${this.img}" class="w-40 h-40 rounded-full object-cover"/>
            <div class="mt-6 text-center">
              <h3 class="text-lg text-white font-semibold">${this.title}</h3>
              <p class="text-white text-[40px] leading-relaxed">${this.sale} Off</p>
              <button class="w-50 h-10 bg-[#ffbe33] text-black rounded-3xl">
                Order Now! 🛒
              </button>
            </div>
          </div>
        </div>
        `
    }
}
let saleProduct = document.getElementById("saleProduct")

let allSales=[
  new Sale(
    1,
    "https://themewagon.github.io/feane/images/o1.jpg",
    "Tasty Thursdays",
    "20%"
  ),
  new Sale(
    2,
    "https://themewagon.github.io/feane/images/o2.jpg",
    "Pizza Days",
    "15%"
  )
]
for (let i = 0; i < allSales.length; i++) {
  saleProduct.innerHTML += allSales[i].showSale()
}

class Menu{
  constructor(img,title,desc,price) {
        this.img=img,
        this.title=title,
        this.desc=desc,
        this.price=price
  }
  showMenu(){
    return `
    <div
            class="bg-[#222831] border border-gray-200 shadow-md w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-4"
          >
            <div
              class="aspect-[3/2] bg-white flex justify-center items-center mx-auto"
            >
              <img
                src="${this.img}"
                class="w-[200px] h-[200px] object-cover"
                alt="Card image"
              />
            </div>

            <div class="p-6">
              <h3 class="text-white text-xl font-semibold">${this.title}</h3>
              <p class="mt-3 text-sm text-white leading-relaxed">
                ${this.desc}
              </p>
              <div
                class="btns flex justify-between items-center text-xl text-white mt-5"
              >
                <div class="price">
                  <p>${this.price}$</p>
                </div>
                <div
                  class="shop w-12 h-12 flex justify-center items-center rounded-full bg-amber-400"
                >
                  <p><i class="fa-solid fa-cart-arrow-down text-white"></i></p>
                </div>
              </div>
            
            </div>
          </div>`
  }
}
let menuCards = document.getElementById("menuCards")
let allCards = [
  new Menu("https://themewagon.github.io/feane/images/f1.png","Delicious Pizza","Cheesy pizza topped with fresh ingredients and baked to perfection.",20),
  new Menu("https://themewagon.github.io/feane/images/f2.png","Beef Burger","Juicy beef burger with lettuce, tomato and our special sauce.",18),
  new Menu("https://themewagon.github.io/feane/images/f3.png","Chicken Burger","Crispy chicken fillet burger with creamy mayo and pickles.",17),
  new Menu("https://themewagon.github.io/feane/images/f4.png","Pasta Alfredo","Creamy Alfredo pasta with parmesan cheese and herbs.",22),
  new Menu("https://themewagon.github.io/feane/images/f5.png","French Fries","Golden crispy fries served with ketchup and cheese dip.",8),
  new Menu("https://themewagon.github.io/feane/images/f6.png","Grilled Sandwich","Toasted sandwich filled with chicken, cheese and veggies.",12),
  new Menu("https://themewagon.github.io/feane/images/f7.png","Chicken Pizza","Soft dough pizza topped with spicy chicken and mozzarella.",21),
  new Menu("https://themewagon.github.io/feane/images/f8.png","Pepperoni Pizza","Classic pepperoni pizza with rich tomato sauce.",23),
  new Menu("https://themewagon.github.io/feane/images/f9.png","Club Sandwich","Triple layer sandwich with chicken, egg, lettuce and sauce.",15),
  new Menu("https://themewagon.github.io/feane/images/f1.png","Mexican Burger","Spicy Mexican style burger with jalapenos and salsa.",19),
  new Menu("https://themewagon.github.io/feane/images/f2.png","BBQ Burger","Smoky BBQ beef burger topped with caramelized onions.",20),
  new Menu("https://themewagon.github.io/feane/images/f3.png","Zinger Burger","Crunchy zinger burger with spicy coating and mayo.",18),
  new Menu("https://themewagon.github.io/feane/images/f4.png","Seafood Pasta","Pasta mixed with shrimp and creamy seafood sauce.",26),
  new Menu("https://themewagon.github.io/feane/images/f5.png","Cheese Balls","Fried cheese balls with stretchy mozzarella inside.",11),
  new Menu("https://themewagon.github.io/feane/images/f6.png","Chicken Wrap","Soft tortilla wrap filled with grilled chicken and sauce.",14),
  new Menu("https://themewagon.github.io/feane/images/f7.png","Veggie Pizza","Healthy vegetable pizza with olives, corn and peppers.",19),
  new Menu("https://themewagon.github.io/feane/images/f8.png","Double Burger","Double patty burger for extra hunger satisfaction.",24),
  new Menu("https://themewagon.github.io/feane/images/f9.png","Tuna Sandwich","Fresh tuna sandwich with lettuce and lemon mayo.",13),
  new Menu("https://themewagon.github.io/feane/images/f1.png","Special Pizza","House special pizza with mixed toppings and cheese.",25),
  new Menu("https://themewagon.github.io/feane/images/f2.png","Mini Burger Set","Small burgers served as a combo snack plate.",16)
];
for (let i = 0; i < allCards.length; i++) {
  menuCards.innerHTML+=allCards[i].showMenu()
  
}
// let allCards =[
//   new Menu(
//     "https://themewagon.github.io/feane/images/f1.png",
//     "Delicious Pizza",
//     "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque",
//     20
//   )
// ]
