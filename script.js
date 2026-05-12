// intialize the arrays//
let itemName = ["shirt", "baggy jeans", "hoodies"];
let itemCost = [10, 20, 30];
let cart = [];
// ask user for budget//
let budget = parseInt(prompt("How Much money do you have "));
//while loop that presents the prices to user and allows them to purchase story items//
while (budget > 0) {
  let ans = prompt(
    "Items for sale :\n" +
      "Shirt: $10 \n" +
      "Baggy Jeans: $20 \n" +
      "Hoodies: $30 \n" +
      "(type none to stop shopping)\n" +
      "Current Budget: " +
      budget +
      "\n" +
      "What would you like to buy? ",
  ).toLowerCase();
  console.log(ans);
  // if user no longer wants to shop they can put none and the loop will not run //
  if (ans === "none") break;
  // finding the store items by using indexof //
  let index = itemName.indexOf(ans);
  console.log(index);
  //if the items do not exist show an alert to the customer//
  if (index == -1) {
    alert("We don't sell that here. Check your spelling!");
  } else {
    let cost = itemCost[index];
    if (budget >= cost) {
      budget = budget - cost;
      cart.push(ans);
      alert(
        " You purchased " +
          ans +
          " for $ " +
          cost +
          "Remaining budget: $ " +
          budget,
      );
    } else {
      alert("You cannot afford this item!");
    }
    // if it does exist and they can afford it allow them to purchase and add to cart.
  }
}
// if the length( items) is above zero then we tell the customer that theyre done
if (cart.length > 0) {
  alert(
    "Shopping Finished! You bought: " +
      cart.join(",") +
      ". Remaining budget: $" +
      budget,
  );
} else alert("Shopping Finished! You bought nothing");
