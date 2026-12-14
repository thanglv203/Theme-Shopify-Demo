class ProductHotpots extends HTMLElement {
    constructor() {
        super();

        this.currentIndex = 0;
        
        this.products = [
            {
                name: "Halsey Floor Lamp",
                price: "$425.00",
                image: "assets/img/trending/Product4.1.webp",
                url: "/"
            },
            {
                name: "Bramble Barrel Chair",
                price: "$795.00",
                image: "assets/img/trending/Product6.1.avif",
                url: "/"
            }
        ];

    }

    connectedCallback() {

        this.markers = this.querySelectorAll(".product-hotspots-marker");

        this.product_image = this.querySelector(".product-card-slide img");

        this.product_name = this.querySelector(".product-card-name a");

        this.product_price = this.querySelector(".price");

        this.button_prev = this.querySelector(".slider-button-prev");

        this.button_next = this.querySelector(".slider-button-next");

        this.eventController = new AbortController();

        this.bindEvents();

        this.productTrans(this.currentIndex);
    }

    bindEvents() {

        this.markers.forEach((marker) => {

            marker.addEventListener("click", () => {

                const index = Number(marker.dataset.index);

                this.productTrans(index);

            }, {
                signal: this.eventController.signal
            });

        });

        this.buttonPrevClick();

        this.buttonNextClick();
    }

    productTrans(index) {

        const product = this.products[index];

        if (!product || !this.markers[index]) {
            return;
        }

        this.currentIndex = index;

        this.product_image.src = product.image;
        this.product_image.alt = product.name;

        this.product_name.textContent = product.name;
        this.product_name.href = product.url;

        this.product_price.textContent = product.price;

        this.markers.forEach((marker) => {
            marker.classList.remove("is-active");
        });

        this.markers[index]?.classList.add("is-active");
    }

    buttonPrevClick() {
        this.button_prev.addEventListener("click", () => {
            let index = this.currentIndex -1;

            if (index < 0) {
                index = this.products.length - 1;
            }

            this.productTrans(index);
        }, {
            signal: this.eventController.signal
        });
    }
    
    buttonNextClick() {
        this.button_next.addEventListener("click", () => {
            let index = this.currentIndex + 1;
            
            if ( index >= this.products.length) {
                index = 0;
            }

            this.productTrans(index);
        }, {
            signal: this.eventController.signal
        });
    }
    

    disconnectedCallback() {
        this.eventController?.abort();
    } 
}

customElements.define("product-hotpots", ProductHotpots);

