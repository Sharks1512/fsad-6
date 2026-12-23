import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Display_Inventory({ inventory }) {

    return (
        <div>
            <h1>Inventory Management</h1>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Quantity</th>
                        <th>Price</th>
                    </tr>
                </thead>

                <tbody>
                    {inventory.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.prodname}</td>
                            <td>{item.qty}</td>
                            <td>{item.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function AddInventory({ refreshInventory }) {

    const [id, setId] = useState(0);
    const [name, setName] = useState('');
    const [qty, setQty] = useState(0);
    const [price, setPrice] = useState(0);

    const SubmitEvent = async (e) => {

        e.preventDefault();

        const fo = {
            id: Number(id),
            prodname: name,
            qty: Number(qty),
            price: Number(price)
        };

        try {
            const response = await axios.post(
                "http://localhost:8000/add", fo
            );

            console.log(response.data);

            refreshInventory();

            setId(0);
            setName('');
            setQty(0);
            setPrice(0);

        } catch (error) {
            console.log("Error adding inventory:", error);
        }
    };

    return (
        <div>
            <h1>Inventory Management1</h1>

            <form onSubmit={SubmitEvent}>
                <table>
                    <tbody>
                        <tr>
                            <td>ID</td>
                            <td>
                                <input
                                    type="number"
                                    value={id}
                                    onChange={(e) =>
                                        setId(e.target.value)
                                    }
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Product Name</td>
                            <td>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) =>
                                        setName(e.target.value)
                                    }
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Quantity</td>
                            <td>
                                <input
                                    type="number"
                                    value={qty}
                                    onChange={(e) =>
                                        setQty(e.target.value)
                                    }
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Price</td>
                            <td>
                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) =>
                                        setPrice(e.target.value)
                                    }
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <input
                                    type="submit"
                                    value="Submit"
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
        </div>
    );
}

function InventoryApp() {

    const [inventory, setInventory] = useState([]);

    const fetchInventory = async () => {
        try {
            const response = await axios.get(
                "http://localhost:8000"
            );

            setInventory(response.data);

        } catch (error) {
            console.log("Error fetching inventory:", error);
        }
    };

    useEffect(() => {
        fetchInventory();
    }, []);

    return (
        <div>
            <Display_Inventory inventory={inventory} />

            <AddInventory refreshInventory={fetchInventory} />
        </div>
    );
}

export { Display_Inventory, AddInventory, InventoryApp };
