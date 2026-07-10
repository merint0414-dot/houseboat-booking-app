import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewHouseboat = () => {

    const [data, changeData] = useState([])

    const fetchData = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/houseboat.json")
            .then(
                (response) => {
                    changeData(response.data)
                }
            )
            .catch(
                (error) => {
                    console.log(error)
                }
            )
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div>
            <NavigationBar />

            <div className="container mt-4">
                <div className="row">
                    <div className="col-12">

                        <div className="card shadow">
                            <div className="card-header bg-primary text-white text-center">
                                <h3>View All Houseboats</h3>
                            </div>

                            <div className="card-body">
                                <div className="row">

                                    {data.map((value, index) => {
                                        return (
                                            <div
                                                className="col-12 col-sm-6 col-md-6 col-lg-4 mb-4"
                                                key={index}
                                            >
                                                <div className="card h-100 shadow">

                                                    <img src={value.image} className="card-img-top" alt={value.boatName} />

                                                    <div className="card-body">

                                                        <h5 className="card-title text-primary">{value.boatName}</h5>
                                                        <p><strong>Boat ID :</strong> {value.boatId}</p>
                                                        <p><strong>Category :</strong> {value.category}</p>
                                                        <p><strong>Bedrooms :</strong> {value.bedrooms}</p>
                                                        <p><strong>Capacity :</strong> {value.capacity}</p>
                                                        <p><strong>Price/Night :</strong> ₹ {value.pricePerNight}</p>
                                                        <p><strong>Route :</strong> {value.route}</p>

                                                    </div>

                                                </div>
                                            </div>
                                        )
                                    })}

                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default ViewHouseboat;