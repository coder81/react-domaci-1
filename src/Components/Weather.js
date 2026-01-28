import React from "react";
import {useState} from "react";


function Weather() {
  let [weather, setWeather] = useState({
    "Beograd": 32,
    "Zagreb" : 33,
    "Ljubljana": 30
  });

  let [newLocation, setNewLocation] = useState("");
  let [newTemperature, setNewTemperature] = useState(50);

  function addNewWeather() {

    if (typeof newLocation === "string" && newLocation.trim().length !== 0 && newTemperature < 50) {
      let allWeather = { ...weather };
      allWeather[newLocation] = newTemperature;
      setWeather(allWeather);
    }
  }

  return (
    <div className="container">
      <div className="row">
        {
          Object.entries(weather).map(([city, temp]) => (
            <div className="col-3 m-1 border border-dark-subtle">
              <h3>{ city }</h3>
              <div className="row">
                <div className="col-7">
                  <h4>{ temp } &#8451;</h4>
                </div>
                <div className="col-5 text-center ">
                  <h3>&#9728;</h3>
                </div>
              </div>
            </div>
          ))
        }
      </div>
      <div className="row">
        <div className="col-5">
          <label htmlFor="">Location :</label>
          <input
            type="text"
            className="form-control form-control-sm"
            style={{width: '220px'}}
            onInput={ (e) => setNewLocation(e.target.value) }
          />
        </div>
        <div className="col-3">
          <label htmlFor="">Degrees (C):</label> <br/>
          <input
            type="number"
            min="-50"
            max="49"
            step="1"
            className="form-control form-control-sm"
            style={{width: '125px'}}
            onKeyPress={(event) => {
              if (!/[0-9]/.test(event.key)) {
                event.preventDefault();
              }
            }}
            onInput={ (e) => setNewTemperature(e.target.value) }
          />
        </div>
        <div className="col-4 align-content-end">
          <button
            className="btn btn-sm btn-outline-success"
            onClick={ addNewWeather }
          >Add</button>
        </div>
      </div>
    </div>
    );


}

export default Weather;