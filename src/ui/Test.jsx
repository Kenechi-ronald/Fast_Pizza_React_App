import { useReducer, useState } from 'react';

const cart = [
  {
    pizzaId: 675,
    name: 'pizz',
    quantity: 1,
    unitPrice: 6,
    totalPrice: 1,
  },
];

function Test() {
  const [pizz, setpizz] = useState(cart);

  return (
    <ul>
      {pizz.map((item) => (
        <li className="px-6 py-3 text-xl font-bold tracking-wide">
          {item.name},{item.pizzaId}.{item.quantity},{item.totalPrice},
          {item.unitPrice}
        </li>
      ))}
      <button
        className="mt-6 rounded-full border bg-yellow-400 px-4 py-3 text-sm uppercase focus:outline-none focus:ring focus:ring-yellow-600 focus:ring-offset-2"
        onClick={(e) => setpizz((pizz) => [])}
      >
        Clear list
      </button>
    </ul>
  );
}

export default Test;
