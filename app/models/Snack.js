// Snack.js
export class Snack {
    constructor(data) {
        this.name = data.name;
        this.price = data.price;
        this.imgUrl = data.imgUrl;
    }



    listCard() {
        return `<div class="card">
      <h1 class="text-center"> Doritos </h1>
      <div class="card-body container-fluid text-center">
        <img src="https://m.media-amazon.com/images/I/71HnPB90QjL._UF894,1000_QL80_.jpg" alt="Doritos">
        <button> Purchase Doritos </button>


      </div>

    </div>

    <div class="card">
      <h1 class="text-center"> Lays </h1>
      <div class="card-body container-fluid text-center">
        <img
          src="https://purepng.com/public/uploads/thumbnail//purepng.com-lays-potato-chipsfood-potato-tasty-pack-lays-chips-taste-product-snaks-941524634052k9txk.png"
          alt="Lays" class="text-center">
        <button> Purchase Lays </button>

      </div>

    </div>

    <div class="card">
      <h1 class="text-center"> Fritos </h1>
      <div class="card-body container-fluid text-center">
        <img src="https://www.fritos.com/sites/fritos.com/files//2020-11/fritos%20original.png" alt="Fritos">
        <button> Purchase Fritos </button>

      </div>

    </div> `}
}