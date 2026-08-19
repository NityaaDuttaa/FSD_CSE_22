const books = [
	{
		title: "The Great Gatsby",
		category: "Classic",
		price: 18,
		image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "Pride and Prejudice",
		category: "Romance",
		price: 22,
		image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "The Alchemist",
		category: "Fiction",
		price: 16,
		image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "Atomic Habits",
		category: "Self-help",
		price: 25,
		image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "The Little Prince",
		category: "Children",
		price: 14,
		image: "https://images.unsplash.com/photo-1511108690759-009324a90311?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "Sapiens",
		category: "History",
		price: 28,
		image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "Where the Crawdads Sing",
		category: "Mystery",
		price: 20,
		image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "The Midnight Library",
		category: "Fiction",
		price: 19,
		image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "Educated",
		category: "Memoir",
		price: 24,
		image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "The Book Thief",
		category: "Historical fiction",
		price: 21,
		image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "Ikigai",
		category: "Self-help",
		price: 17,
		image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=500&q=80"
	},
	{
		title: "The Hobbit",
		category: "Fantasy",
		price: 23,
		image: "https://images.unsplash.com/photo-1518373714866-3f1478910cc0?auto=format&fit=crop&w=500&q=80"
	}
];

const parent = document.getElementById("book");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const viewCartButton = document.getElementById("view-cart");
const cartDetails = document.getElementById("cart-details");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");
const sortBooks = document.getElementById("sort-books");
const resultsCount = document.getElementById("results-count");
const cartItems = [];

books.forEach((book) => {
	const option = document.createElement("option");
	option.value = book.category;
	option.innerText = book.category;
	categoryFilter.appendChild(option);
});

function updateCartSummary() {
	const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
	const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
	cartCount.innerText = itemCount;
	cartTotal.innerText = total.toFixed(2);
}

function addToCart(book) {
	const existingItem = cartItems.find((item) => item.title === book.title);
	if (existingItem) {
		existingItem.quantity += 1;
	} else {
		cartItems.push({ ...book, quantity: 1 });
	}
	updateCartSummary();
	if (!cartDetails.hidden) {
		renderCart();
	}
}

function renderCart() {
	cartDetails.innerHTML = "";

	const heading = document.createElement("h2");
	heading.innerText = "Your Cart";
	cartDetails.appendChild(heading);

	if (cartItems.length === 0) {
		const emptyMessage = document.createElement("p");
		emptyMessage.innerText = "Your cart is empty.";
		emptyMessage.setAttribute("class", "cart-empty");
		cartDetails.appendChild(emptyMessage);
		return;
	}

	const list = document.createElement("ul");
	cartItems.forEach((book) => {
		const item = document.createElement("li");
		const info = document.createElement("span");
		info.setAttribute("class", "cart-item-info");
		info.innerText = `${book.title} - $${(book.price * book.quantity).toFixed(2)}`;

		const controls = document.createElement("span");
		controls.setAttribute("class", "cart-item-controls");
		const decreaseButton = document.createElement("button");
		decreaseButton.innerText = "-";
		decreaseButton.setAttribute("class", "quantity-button");
		decreaseButton.addEventListener("click", () => {
			if (book.quantity > 1) {
				book.quantity -= 1;
			} else {
				cartItems.splice(cartItems.indexOf(book), 1);
			}
			updateCartSummary();
			renderCart();
		});

		const quantity = document.createElement("span");
		quantity.innerText = book.quantity;
		const increaseButton = document.createElement("button");
		increaseButton.innerText = "+";
		increaseButton.setAttribute("class", "quantity-button");
		increaseButton.addEventListener("click", () => {
			book.quantity += 1;
			updateCartSummary();
			renderCart();
		});

		controls.appendChild(decreaseButton);
		controls.appendChild(quantity);
		controls.appendChild(increaseButton);
		item.appendChild(info);
		item.appendChild(controls);
		list.appendChild(item);
	});
	cartDetails.appendChild(list);

	const clearButton = document.createElement("button");
	clearButton.innerText = "Clear Cart";
	clearButton.setAttribute("class", "cart-action");
	clearButton.addEventListener("click", () => {
		cartItems.length = 0;
		updateCartSummary();
		renderCart();
	});
	const checkoutButton = document.createElement("button");
	checkoutButton.innerText = "Checkout";
	checkoutButton.setAttribute("class", "cart-action");
	checkoutButton.setAttribute("id", "checkout");
	checkoutButton.addEventListener("click", () => {
		document.getElementById("payment-form").scrollIntoView({ behavior: "smooth" });
	});
	cartDetails.appendChild(clearButton);
	cartDetails.appendChild(checkoutButton);
}

viewCartButton.addEventListener("click", () => {
	if (cartDetails.hidden) {
		renderCart();
		cartDetails.hidden = false;
		viewCartButton.innerText = "Hide Cart";
	} else {
		cartDetails.hidden = true;
		viewCartButton.innerText = "View Cart";
	}
});

function renderBooks() {
	const searchTerm = searchInput.value.trim().toLowerCase();
	const selectedCategory = categoryFilter.value;
	const sortOption = sortBooks.value;
	let visibleBooks = books.filter((book) => {
		const matchesSearch = book.title.toLowerCase().includes(searchTerm);
		const matchesCategory = selectedCategory === "all" || book.category === selectedCategory;
		return matchesSearch && matchesCategory;
	});

	if (sortOption === "price-low") {
		visibleBooks.sort((firstBook, secondBook) => firstBook.price - secondBook.price);
	} else if (sortOption === "price-high") {
		visibleBooks.sort((firstBook, secondBook) => secondBook.price - firstBook.price);
	} else if (sortOption === "title") {
		visibleBooks.sort((firstBook, secondBook) => firstBook.title.localeCompare(secondBook.title));
	}

	parent.innerHTML = "";
	resultsCount.innerText = `${visibleBooks.length} book${visibleBooks.length === 1 ? "" : "s"} found`;

	if (visibleBooks.length === 0) {
		const noResults = document.createElement("p");
		noResults.innerText = "No books match your search.";
		noResults.setAttribute("class", "no-results");
		parent.appendChild(noResults);
		return;
	}

	visibleBooks.forEach((book) => {
	const div = document.createElement("div");
	div.setAttribute("class", "book");

	const image = document.createElement("img");
	image.setAttribute("src", book.image);
	image.setAttribute("alt", book.title);

	const title = document.createElement("h2");
	title.innerText = book.title;

	const category = document.createElement("p");
	category.innerText = book.category;
	category.setAttribute("class", "category");

	const price = document.createElement("p");
	price.innerText = `Price: $${book.price.toFixed(2)}`;

	const button = document.createElement("button");
	button.innerText = "Add to Cart";
	button.setAttribute("class", "btn");
	button.addEventListener("click", () => {
		addToCart(book);
		button.innerText = "Added";
		setTimeout(() => {
			button.innerText = "Add to Cart";
		}, 800);
	});

	const favoriteButton = document.createElement("button");
	favoriteButton.innerText = "♡";
	favoriteButton.setAttribute("class", "favorite");
	favoriteButton.setAttribute("type", "button");
	favoriteButton.setAttribute("aria-label", `Add ${book.title} to wishlist`);
	favoriteButton.addEventListener("click", () => {
		favoriteButton.innerText = favoriteButton.innerText === "♡" ? "♥" : "♡";
	});

	div.appendChild(image);
	div.appendChild(title);
	div.appendChild(category);
	div.appendChild(price);
	div.appendChild(button);
	div.appendChild(favoriteButton);
	parent.appendChild(div);
});
}

searchInput.addEventListener("input", renderBooks);
categoryFilter.addEventListener("change", renderBooks);
sortBooks.addEventListener("change", renderBooks);
renderBooks();

document.getElementById("review-form").addEventListener("submit", (event) => {
	event.preventDefault();
	document.getElementById("review-message").innerText = "Thank you for sharing your review!";
	event.target.reset();
});

document.getElementById("delivery-form").addEventListener("submit", (event) => {
	event.preventDefault();
	document.getElementById("delivery-message").innerText = "Delivery details saved successfully.";
});

document.getElementById("payment-form").addEventListener("submit", (event) => {
	event.preventDefault();
	const paymentMessage = document.getElementById("payment-message");
	const deliveryForm = document.getElementById("delivery-form");
	if (cartItems.length === 0) {
		paymentMessage.innerText = "Add a book to your cart before checkout.";
		return;
	}
	if (!deliveryForm.reportValidity()) {
		paymentMessage.innerText = "Please complete your delivery details first.";
		return;
	}
	paymentMessage.innerText = "Payment successful! Your order has been placed.";
	cartItems.length = 0;
	updateCartSummary();
	if (!cartDetails.hidden) {
		renderCart();
	}
});