let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let total = document.getElementById("total");
let discount = document.getElementById("discount");

let mood = "create";
let temp;
// get totlal
const getTotal = () => {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "#040";
  } else {
    total.innerHTML = "";
    total.style.background = "rgb(233, 35, 35)";
  }
};
// create product
let dataProduct;
if (localStorage.product != null) {
  dataProduct = JSON.parse(localStorage.product);
} else {
  dataProduct = [];
}

submit.onclick = function () {
  let newProduct = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    count: count.value,
    category: category.value.toLowerCase(),
    discount: discount.value,
    total: total.innerHTML,
  };
  if (title.value != "" && price.value != "" && category.value != "") {
    if (mood === "create") {
      if (newProduct.count > 1) {
        for (let i = 0; i < newProduct.count; i++) {
          dataProduct.push(newProduct);
        }
      } else {
        dataProduct.push(newProduct);
      }
    } else {
      dataProduct[temp] = newProduct;
      mood = "create";
      submit.innerHTML = "Create";
      count.style.display = "block";
    }
  clearDara();

  }

  // save localStorage
  localStorage.setItem("product", JSON.stringify(dataProduct));
  showData();
};

// clear inputs
function clearDara() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  count.value = "";
  category.value = "";
  discount.value = "";
  total.innerHTML = "";
}

// read
function showData() {
  getTotal();
  let table = "";
  for (let i = 0; i < dataProduct.length; i++) {
    table += `
    
    <tr>
            <td>${i+1}</td>
            <td>${dataProduct[i].title} </td>
            <td>${dataProduct[i].price} </td>
            <td>${dataProduct[i].taxes} </td>
            <td>${dataProduct[i].ads} </td>
            <td>${dataProduct[i].discount} </td>
            <td>${dataProduct[i].total} </td>
            <td>${dataProduct[i].category} </td>
            <td><button onClick='updateData(${i})' id="update">update</button></td>
            <td><button onClick='deletData(${i})' id="delete">delete</button></td>
          </tr>
    
    
    `;
  }

  document.getElementById("tbody").innerHTML = table;
  let btnDeleteAll = document.getElementById("deleteAll");
  if (dataProduct.length > 0) {
    btnDeleteAll.innerHTML = `
    <button onClick='deleteAll()' >Delete All(${dataProduct.length})</button>
    
    `;
  } else {
    btnDeleteAll.innerHTML = "";
  }
}

showData();

// delete
function deletData(i) {
  dataProduct.splice(i, 1);
  localStorage.product = JSON.stringify(dataProduct);

  showData();
}
// delete All
function deleteAll() {
  localStorage.clear();
  dataProduct.splice(0);
  showData();
}

// count

// update

function updateData(i) {
  title.value = dataProduct[i].title;
  price.value = dataProduct[i].price;
  taxes.value = dataProduct[i].taxes;
  ads.value = dataProduct[i].ads;
  discount.value = dataProduct[i].discount;
  getTotal();
  count.style.display = "none";
  category.value = dataProduct[i].category;
  submit.innerHTML = "Update";
  mood = "update";
  temp = i;

  scroll({ top: 0, behavior: "smooth" });
}
// search

let searchMood = "title";

function getSearchMood(id) {
  let search = document.getElementById("search");
  if (id == "searchTitle") {
    searchMood = "title";
  } else {
    searchMood = "category";
  }
  search.placeholder = "Search By " + searchMood;

  search.focus();
  search.value = "";
  showData();
}
function searchData(value) {
  let table = "";
  if (searchMood == "title") {
    for (let i = 0; i < dataProduct.length; i++) {
      if (dataProduct[i].title.includes(value.toLowerCase())) {
        table += `
    
    <tr>
            <td>${i}</td>
            <td>${dataProduct[i].title} </td>
            <td>${dataProduct[i].price} </td>
            <td>${dataProduct[i].taxes} </td>
            <td>${dataProduct[i].ads} </td>
            <td>${dataProduct[i].discount} </td>
            <td>${dataProduct[i].total} </td>
            <td>${dataProduct[i].category} </td>
            <td><button onclick='updateData(${i})' id="update">update</button></td>
            <td><button onclick='deletData(${i})' id="delete">delete</button></td>
          </tr>
    
    
    `;
      }
    }
  } else {
    for (let i = 0; i < dataProduct.length; i++) {
      if (dataProduct[i].category.includes(value.toLowerCase())) {
        table += `
    
    <tr>
            <td>${i}</td>
            <td>${dataProduct[i].title} </td>
            <td>${dataProduct[i].price} </td>
            <td>${dataProduct[i].taxes} </td>
            <td>${dataProduct[i].ads} </td>
            <td>${dataProduct[i].discount} </td>
            <td>${dataProduct[i].total} </td>
            <td>${dataProduct[i].category} </td>
            <td><button onClick='updateData(${i})' id="update">update</button></td>
            <td><button onClick='deletData(${i})' id="delete">delete</button></td>
          </tr>
    
    
    `;
      }
    }
  }
  document.getElementById("tbody").innerHTML = table;
}
