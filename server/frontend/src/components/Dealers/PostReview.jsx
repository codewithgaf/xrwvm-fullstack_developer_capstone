import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "./Dealers.css";
import "../assets/style.css";
import Header from '../Header/Header';

const PostReview = () => {
  const [dealer, setDealer] = useState({});
  const [review, setReview] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [date, setDate] = useState("");
  const [carmodels, setCarmodels] = useState([]);

  let curr_url = window.location.href;
  let root_url = curr_url.substring(0, curr_url.indexOf("postreview"));
  let params = useParams();
  let id = params.id;
  let dealer_url = root_url + `djangoapp/dealer/${id}`;
  let review_url = root_url + `djangoapp/add_review`;
  let carmodels_url = root_url + `djangoapp/get_cars`;

  const postreview = async () => {
    let name = sessionStorage.getItem("firstname") + " " + sessionStorage.getItem("lastname");
    if (name.includes("null")) {
      name = sessionStorage.getItem("username");
    }
    if (!model || review === "" || date === "" || year === "" || model === "") {
      alert("All details are mandatory");
      return;
    }

    let model_split = model.split(" ");
    let make_chosen = model_split[0];
    let model_chosen = model_split.slice(1).join(" ");

    let jsoninput = JSON.stringify({
      "name": name,
      "dealership": id,
      "review": review,
      "purchase": true,
      "purchase_date": date,
      "car_make": make_chosen,
      "car_model": model_chosen,
      "car_year": year,
    });

    const res = await fetch(review_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: jsoninput,
    });

    const json = await res.json();
    if (json.status === 200) {
      window.location.href = window.location.origin + "/dealer/" + id;
    } else {
      alert(json.message || "Error posting review. Make sure you are logged in.");
    }
  };

  useEffect(() => {
    const get_dealer = async () => {
      const res = await fetch(dealer_url, {
        method: "GET"
      });
      const retobj = await res.json();

      if (retobj.status === 200) {
        let dealerobjs = Array.from(retobj.dealer);
        if (dealerobjs.length > 0) {
          setDealer(dealerobjs[0]);
        }
      }
    };

    const get_cars = async () => {
      const res = await fetch(carmodels_url, {
        method: "GET"
      });
      const retobj = await res.json();

      let carmodelsarr = Array.from(retobj.CarModels);
      setCarmodels(carmodelsarr);
    };

    get_dealer();
    get_cars();
  }, [dealer_url, carmodels_url]);

  return (
    <div>
      <Header />
      <div style={{ margin: "4% auto", maxWidth: "600px", padding: "24px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", backgroundColor: "#fff" }}>
        <h1 style={{ color: "darkblue", marginBottom: "20px" }}>
          Review for {dealer.full_name}
        </h1>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="review" style={{ display: "block", fontWeight: "bold", marginBottom: "6px" }}>
            Your Review
          </label>
          <textarea
            id="review"
            rows="6"
            placeholder="Share your experience with this dealership..."
            style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
            onChange={(e) => setReview(e.target.value)}
          />
        </div>

        <div className="input_field" style={{ marginBottom: "14px" }}>
          <label style={{ display: "inline-block", width: "130px", fontWeight: "bold" }}>Purchase Date</label>
          <input type="date" onChange={(e) => setDate(e.target.value)} style={{ padding: "6px", borderRadius: "4px", border: "1px solid #ccc" }} />
        </div>

        <div className="input_field" style={{ marginBottom: "14px" }}>
          <label htmlFor="cars" style={{ display: "inline-block", width: "130px", fontWeight: "bold" }}>Car Make & Model</label>
          <select name="cars" id="cars" defaultValue="" onChange={(e) => setModel(e.target.value)} style={{ padding: "6px", borderRadius: "4px", border: "1px solid #ccc" }}>
            <option value="" disabled hidden>Choose Car Make and Model</option>
            {carmodels.map((carmodel, index) => (
              <option key={index} value={carmodel.CarMake + " " + carmodel.CarModel}>
                {carmodel.CarMake} {carmodel.CarModel}
              </option>
            ))}
          </select>
        </div>

        <div className="input_field" style={{ marginBottom: "20px" }}>
          <label style={{ display: "inline-block", width: "130px", fontWeight: "bold" }}>Car Year</label>
          <input
            type="number"
            placeholder="2015 - 2023"
            onChange={(e) => setYear(e.target.value)}
            max={2023}
            min={2015}
            style={{ padding: "6px", borderRadius: "4px", border: "1px solid #ccc", width: "130px" }}
          />
        </div>

        <div>
          <button
            className="postreview"
            onClick={postreview}
            style={{ padding: "10px 24px", backgroundColor: "darkblue", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}
          >
            Post Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostReview;
