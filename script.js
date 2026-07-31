const form = document.querySelector('form');

if (form) {
    const feedback = document.getElementById('form-feedback');

    form.addEventListener('submit', function (event) {
        const customerName = document.getElementById('customer-name').value.trim();
        const phoneNumber = document.getElementById('phone-number').value.trim();
        const email = document.getElementById('email').value.trim();
        const quantity = document.getElementById('quantity').value;
        const deliveryAddress = document.getElementById('delivery-address').value.trim();
        const foodItem = document.getElementById('food-item').value;

        let isValid = true;
        let firstInvalidField;

        form.querySelectorAll('.is-invalid').forEach(function (field) {
            field.classList.remove('is-invalid');
            field.removeAttribute('aria-invalid');
        });

        function showError(field, message) {
            if (!firstInvalidField) {
                firstInvalidField = field;
            }
            field.classList.add('is-invalid');
            field.setAttribute('aria-invalid', 'true');
            feedback.textContent = message;
            isValid = false;
        }

        if (customerName === '') {
            showError(document.getElementById('customer-name'), 'Please enter your name.');
        } else if (customerName.length < 2) {
            showError(document.getElementById('customer-name'), 'Your name must be at least 2 characters long.');
        }

        if (phoneNumber === '') {
            showError(document.getElementById('phone-number'), 'Please enter a phone number.');
        } else if (!/^\+?[0-9\s-]{7,15}$/.test(phoneNumber)) {
            showError(document.getElementById('phone-number'), 'Please enter a valid phone number.');
        }

        if (email === '') {
            showError(document.getElementById('email'), 'Please enter your email address.');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showError(document.getElementById('email'), 'Please enter a valid email address.');
        }

        if (foodItem === '') {
            showError(document.getElementById('food-item'), 'Please choose a food item.');
        }

        const quantityValue = Number(quantity);

        if (quantity === '' || !Number.isInteger(quantityValue) || quantityValue <= 0) {
            showError(document.getElementById('quantity'), 'Quantity must be a whole number greater than zero.');
        }

        if (deliveryAddress === '') {
            showError(document.getElementById('delivery-address'), 'Please enter your delivery address.');
        }

        if (!isValid) {
            feedback.className = 'form-feedback error';
            firstInvalidField.focus();
            event.preventDefault();
        } else if (window.location.protocol === 'file:') {
            event.preventDefault();
            showLocalConfirmation({
                customerName: customerName,
                foodItem: foodItem,
                quantity: quantityValue,
                deliveryAddress: deliveryAddress,
                orderNotes: document.getElementById('order-notes').value.trim()
            });
        } else {
            feedback.className = 'form-feedback success';
            feedback.textContent = 'Your order is being submitted...';
        }
    });

    form.addEventListener('reset', function () {
        feedback.className = 'form-feedback';
        feedback.textContent = '';
        form.querySelectorAll('.is-invalid').forEach(function (field) {
            field.classList.remove('is-invalid');
            field.removeAttribute('aria-invalid');
        });
    });

    function showLocalConfirmation(order) {
        const prices = {
            pizza: 12.50,
            burger: 8.00,
            pasta: 10.50,
            salad: 7.00
        };
        const unitPrice = prices[order.foodItem] || 0;
        const total = unitPrice * order.quantity;
        const main = document.querySelector('main');

        main.className = 'confirmation';
        main.innerHTML = `
            <p class="eyebrow">QuickBite</p>
            <h1>Order confirmed</h1>
            <p class="intro">Thanks, ${escapeHtml(order.customerName)}. Your order has been received.</p>
            <section class="order-summary">
                <h2>Order summary</h2>
                <p><strong>Food item:</strong> ${escapeHtml(order.foodItem.charAt(0).toUpperCase() + order.foodItem.slice(1))}</p>
                <p><strong>Quantity:</strong> ${order.quantity}</p>
                <p><strong>Delivery address:</strong> ${escapeHtml(order.deliveryAddress)}</p>
                <p><strong>Order notes:</strong> ${order.orderNotes ? escapeHtml(order.orderNotes) : 'None'}</p>
                <p><strong>Unit price:</strong> KSH ${unitPrice.toFixed(2)}</p>
                <p class="total"><strong>Total:</strong> KSH ${total.toFixed(2)}</p>
            </section>
            <a class="back-link" href="index.html">Place another order</a>`;
    }

    function escapeHtml(value) {
        return value.replace(/[&<>'"]/g, function (character) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[character];
        });
    }
}
