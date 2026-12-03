let products = JSON.parse(localStorage.getItem("shoppingList")) || [];

function saveProducts() {
    localStorage.setItem("shoppingList", JSON.stringify(products));
}

function showProducts() {
    $("#table-body").empty();

    products.forEach(function(product, index) {
        const tr = $("<tr>");

        const checkTd = $("<td>");
        const itemTd = $("<td>").text(product.item);
        const amountTd = $("<td>").text(product.amount);
        const actionTd = $("<td>");

        const checkButton = $("<button>")
            .attr("type", "button")
            .addClass("check-button")
            .text(product.bought ? "✓" : "")
            .attr("aria-label", product.bought ? "Peru ostettu" : "Merkitse ostetuksi")
            .attr("aria-pressed", String(product.bought));

        if (product.bought) {
            tr.addClass("bought");
        }

        checkButton.on("click", function() {
            product.bought = !product.bought;
            saveProducts();
            showProducts();
        });

        const deleteButton = $("<button>")
            .attr("type", "button")
            .text("Poista")
            .addClass("delete-button");

        deleteButton.on("click", function() {
            products.splice(index, 1);
            saveProducts();
            showProducts();
        });

        checkTd.append(checkButton);
        actionTd.append(deleteButton);

        tr.append(checkTd, itemTd, amountTd, actionTd);

        $("#table-body").append(tr);
    });
}

$("#shopping-form").on("submit", function(event) {
    event.preventDefault();

    const item = $("#item-input").val().trim();
    const amount = $("#amount-input").val().trim();

    $("#item-input").removeClass("invalid");
    $("#amount-input").removeClass("invalid");

    $("#item-error").text("");
    $("#amount-error").text("");

    let valid = true;

    if (item.length < 2) {
        $("#item-input").addClass("invalid");
        $("#item-error").text("Tuotteen nimessä pitää olla vähintään 2 merkkiä.");
        valid = false;
    }

    if (amount === "" || !Number.isInteger(Number(amount)) || Number(amount) < 1) {
        $("#amount-input").addClass("invalid");
        $("#amount-error").text("Anna positiivinen kokonaisluku.");
        valid = false;
    }

    if (!valid) {
        return;
    }

    const product = {
        item: item,
        amount: amount,
        bought: false
    };

    products.push(product);

    saveProducts();
    showProducts();

    $("#shopping-form")[0].reset();
});

$(document).ready(function() {
    showProducts();
});