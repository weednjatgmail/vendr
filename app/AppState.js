
import { Snack } from './models/Snack.js';
import { EventEmitter } from './utils/EventEmitter.js'
import { createObservableProxy } from './utils/ObservableProxy.js'

class ObservableAppState extends EventEmitter {

  /**@type {import('./models/Example.js').Example[]} */
  examples = []


  // AppState.js
  snacks = [
    new Snack({
      name: "Doritos",
      price: 3.50,
      imgUrl: "https://m.media-amazon.com/images/I/71HnPB90QjL._UF894,1000_QL80_.jpg"
      ,
    }),
    new Snack({
      name: "Lays",
      price: 3.10,
      imgUrl: "https://purepng.com/public/uploads/thumbnail//purepng.com-lays-potato-chipsfood-potato-tasty-pack-lays-chips-taste-product-snaks-941524634052k9txk.png"
    }),

    new Snack({

      name: "Fritos",
      price: 2.90,
      imgUrl: "https://www.fritos.com/sites/fritos.com/files//2020-11/fritos%20original.png"

    })





  ];

  money = 0;

}

export const AppState = createObservableProxy(new ObservableAppState())