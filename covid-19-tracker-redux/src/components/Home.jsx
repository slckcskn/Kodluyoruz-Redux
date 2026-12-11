import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getCountries,
  getTotalCovid,
  getTotalCovidCountry,
} from "../redux/covidServices";

import {
  VictoryChart,
  VictoryBar,
  VictoryAxis,
  VictoryTheme,
  VictoryTooltip,
  VictoryLabel
} from "victory";

function Home() {
  const dispatch = useDispatch();
  const countries = useSelector((state) => state.covid.countries);
  const totalData = useSelector((state) => state.covid.totalData);
  const totalCountryData = useSelector((state) => state.covid.totalCountryData);
  const [selectedCountry, setSelectedCountry] = useState("");

  useEffect(() => {
    dispatch(getCountries());
    dispatch(getTotalCovid());
  }, [dispatch]);

  useEffect(() => {
    if (selectedCountry) {
      // Seçilen ülkenin iso kodunu bul
      const selected = countries.find((c) => c.name === selectedCountry);
      if (selected && selected.iso) {
        dispatch(getTotalCovidCountry(selected.iso));
      }
    }
  }, [selectedCountry, countries, dispatch]);

  console.log("Country List:", countries);
  console.log("Total Covid Data:", totalData);
  console.log("Total Country Covid Data:", totalCountryData);

  // Gösterilecek veri: ülke seçiliyse totalCountryData, değilse totalData
  const displayData =
    selectedCountry && totalCountryData ? totalCountryData : totalData;

  const chartData = [
    { label: "Infected", value: displayData.active || 0 },
    { label: "Deaths", value: displayData.deaths || 0 },
    { label: "Recovered", value: displayData.recovered || 0 },
    { label: "Active", value: displayData.confirmed || 0 },
  ];

  return (
    <div>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 text-center">
            <a
              href="https://github.com/slckcskn/Kodluyoruz-Redux/tree/main/covid-19-tracker-redux"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              style={{ display: "inline-block", color: "#222", marginBottom: "8px" }}
            >
              <svg height={22} width={22} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </a>
            <br />
            <img src="./covidlogo.svg" alt="covidlogo" height={100} />
            <p style={{fontFamily: "Arial, sans-serif", marginTop: "10px"}}>Global and Country Wise Cases of Corona Virus</p>
            <p style={{fontFamily: "Arial, sans-serif"}}>(For a Particular select a Country from below)</p>
          </div>

          <div className="row g-4 mt-3">
            <div className="col-12 col-md-3 rounded-2">
              <div
                className="card h-100"
                style={{ backgroundColor: "lightblue" }}
              >
                <div className="card-body">
                  <h5 className="card-title">Infected</h5>
                  <p
                    className="card-text"
                    style={{ fontSize: "1.5rem", fontWeight: "bold" }}
                  >
                    {displayData.active !== undefined &&
                    displayData.active !== null
                      ? displayData.active.toLocaleString()
                      : ""}
                  </p>
                  <p className="card-text">
                    Last Updated at: {displayData.last_update}
                  </p>
                  <p className="card-text" style={{ fontWeight: "bold" }}>
                    Number of infected cases of COVID-19
                  </p>
                  <p className="card-text" style={{ fontWeight: "bold" }}>
                    {selectedCountry
                      ? `Data for ${selectedCountry}`
                      : "Worldwide"}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-3">
              <div
                className="card h-100"
                style={{ backgroundColor: "lightgreen" }}
              >
                <div className="card-body">
                  <h5 className="card-title">Recovered</h5>
                  <p
                    className="card-text"
                    style={{ fontSize: "1.5rem", fontWeight: "bold" }}
                  >
                    {displayData.recovered !== undefined &&
                    displayData.recovered !== null
                      ? displayData.recovered.toLocaleString()
                      : ""}
                  </p>
                  <p className="card-text">
                    Last Updated at: {displayData.last_update}
                  </p>
                  <p className="card-text" style={{ fontWeight: "bold" }}>
                    Number of recoveries from COVID-19
                  </p>
                  <p className="card-text" style={{ fontWeight: "bold" }}>
                    {selectedCountry
                      ? `Data for ${selectedCountry}`
                      : "Worldwide"}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-3">
              <div
                className="card h-100"
                style={{ backgroundColor: "lightcoral" }}
              >
                <div className="card-body">
                  <h5 className="card-title">Deaths</h5>
                  <p
                    className="card-text"
                    style={{ fontSize: "1.5rem", fontWeight: "bold" }}
                  >
                    {displayData.deaths !== undefined &&
                    displayData.deaths !== null
                      ? displayData.deaths.toLocaleString()
                      : ""}
                  </p>
                  <p className="card-text">
                    Last Updated at: {displayData.last_update}
                  </p>
                  <p className="card-text" style={{ fontWeight: "bold" }}>
                    Number of deaths caused by COVID-19
                  </p>
                  <p className="card-text" style={{ fontWeight: "bold" }}>
                    {selectedCountry
                      ? `Data for ${selectedCountry}`
                      : "Worldwide"}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-3">
              <div
                className="card h-100"
                style={{ backgroundColor: "lightyellow" }}
              >
                <div className="card-body">
                  <h5 className="card-title">Active</h5>
                  <p
                    className="card-text"
                    style={{ fontSize: "1.5rem", fontWeight: "bold" }}
                  >
                    {displayData.confirmed !== undefined &&
                    displayData.confirmed !== null
                      ? displayData.confirmed.toLocaleString()
                      : ""}
                  </p>
                  <p className="card-text">
                    Last Updated at: {displayData.last_update}
                  </p>
                  <p className="card-text" style={{ fontWeight: "bold" }}>
                    Number of active cases of COVID-19
                  </p>
                  <p className="card-text" style={{ fontWeight: "bold" }}>
                    {selectedCountry
                      ? `Data for ${selectedCountry}`
                      : "Worldwide"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{ display: "flex", justifyContent: "center" }}
            className="col-md-12 mt-5"
          >
            <select
              className="form-select country-select w-25"
              aria-label="Default select example"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
            >
              <option value="">Worldwide</option>
              {countries.map((country, index) => (
                <option key={index} value={country.name}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6 text-center mt-2">
            
            <div>
              <VictoryChart theme={VictoryTheme.material} domainPadding={25}>
                <VictoryLabel
                  text={`Current state in ${selectedCountry || "Worldwide"}`}
                  x={175}
                  y={30}
                  textAnchor="middle"
                />

                <VictoryAxis
                  tickValues={[1, 2, 3, 4]}
                  tickFormat={["Cases", "Deaths", "Recovered", "Active"]}
                />
                <VictoryAxis
                  dependentAxis
                  tickFormat={(x) => `${x / 1000000}M`}
                />
                <VictoryBar
                  data={chartData}
                  labelComponent={<VictoryTooltip />}
                  x="label"
                  y="value"
                  style={{
                    data: {
                      fill: ({ datum }) => {
                        if (datum.label === "Infected") return "lightblue";
                        if (datum.label === "Deaths") return "lightcoral";
                        if (datum.label === "Recovered") return "lightgreen";
                        if (datum.label === "Active") return "lightyellow";
                        return "gray";
                      },
                      width: 40,
                    },
                  }}
                />
              </VictoryChart>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
