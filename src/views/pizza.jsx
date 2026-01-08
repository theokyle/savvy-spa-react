import { useEffect, useState } from "react";
import { useOutletContext } from "react-router"
import axios from "axios";


export default function Pizza() {
    const setTitle = useOutletContext();
    const [pizzas, setPizzas] = useState([]);

    useEffect(() => {
        setTitle("Pizza");
    }, [setTitle]);

    useEffect(() => {
        axios
          .get(`https://sc-pizza-api.onrender.com/pizzas`)
          .then(response => {
            setPizzas(response.data); 
          })
          .catch((error) => {
            console.log("It puked", error);
          });
    }, [])

    return <section id="pizza">
        <table id="pizzas">
            <thead>
                <tr>
                    <th>Crust</th>
                    <th>Cheese</th>
                    <th>Sauce</th>
                </tr>
            </thead>
            <tbody>
                {pizzas.map(pizza => {
                    return <tr key={pizza._id}>
                        <td>{pizza.crust}</td>
                        <td>{pizza.cheese}</td>
                        <td>{pizza.sauce}</td>
                    </tr>
                })}
            </tbody>
        </table>
    </section>
}