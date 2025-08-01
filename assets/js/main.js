const products = [
  {
    id: 0,
    image: "./assets/img/p1.png",
    title: "VS Pace Mens Trainers",
    price: 120,
    discount: 50,
  },
  {
    id: 1,
    image: "./assets/img/p2.png",
    title: "Infernus V3",
    price: 100,
    discount: 0,
  },
  {
    id: 2,
    image: "./assets/img/p3.png",
    title: "Alpha All-Purpose Gen Z",
    price: 20,
    discount: 30,
  },
  {
    id: 3,
    image: "./assets/img/p4.png",
    title: "A11 Sky",
    price: 20,
    discount: 15,
  },
  {
    id: 4,
    image: "./assets/img/p5.png",
    title: "Urban Tracks ",
    price: 100,
    discount: 0,
  },
  {
    id: 5,
    image: "./assets/img/p6.png",
    title: "Court Vision",
    price: 20,
    discount: 0,
  },
  {
    id: 6,
    image: "./assets/img/p7.png",
    title: "Classic Core 99",
    price: 20,
    discount: 15,
  },
  {
    id: 7,
    image: "./assets/img/p8.png",
    title: "Quick Pace V2",
    price: 100,
    discount: 10,
  },
  {
    id: 8,
    image: "./assets/img/p9.png",
    title: "Air Max T6 Waterproof ",
    price: 20,
    discount: 0,
  },
  {
    id: 9,
    image: "./assets/img/p10.png",
    title: "High Breed F2",
    price: 20,
    discount: 40,
  },
];

const allProducts = document.getElementById('all-products')
const search = document.getElementById('search')
const cartIcon = document.getElementById('cartIcon')
const cart= document.getElementById('cart')
const overlay= document.getElementById('overlay')
console.log(overlay)
console.log(cart)
const displayProducts=(products)=>{
  allProducts.innerHTML=''
  products.forEach(product => {
    const newPrice = product.price * (1 - (product.discount/100));
    allProducts.innerHTML+=`
    <div class="box">
          ${ product.discount>0 ? `<span class="discount">${product.discount}% OFF</span>` : ''}
            <div class="img-box">
            <img class="images" src=${product.image} />
    </div>
          <div class="bottom">
            <p>${product.title}</p>
            <div>${ product.discount>0 ? `<span>$${newPrice.toFixed(2)}</span><del>$${product.price.toFixed(2)}</del>`:`<span>$${product.price.toFixed(2)}</span>`}</div>
            <button>Add to cart</button>
          </div>
    </div>
    `
  });
}

search.addEventListener( "input",(e)=>{
  const searchValue=e.target.value.toLowerCase()
  const filterProducts=products.filter(product=>
    product.title.toLowerCase().includes(searchValue)
  )
  displayProducts(filterProducts)
  
})

const popup = document.querySelectorAll('.popup')
cartIcon.addEventListener( "click" , ()=>{
  overlay.classList.add('show')
  cart.classList.add('show')
  
})
overlay.addEventListener( "click" , ()=>{
  ShowOverlay=overlay.classList.contains('show')
  if (ShowOverlay) {
    overlay.classList.remove('show')
    cart.classList.remove('show')
  }
})

displayProducts(products)