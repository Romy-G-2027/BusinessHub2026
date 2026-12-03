import React from "react";
import "./TerraYield.css";

function TerraYield() {
  return (
    <main className="terrayield-page">

      {/* COMPANY TITLE */}
      <h1 className="terrayield-title">TerraYield</h1>

      {/* COMPANY DESCRIPTION AND IMAGE */}
      <section className="terrayield-intro">

        <div className="terrayield-description">
          <h3>Description</h3>

          <p>
            TerraYield is a sustainable agriculture and
            eco-investing platform that helps people support
            responsible farming, renewable energy and
            reforestation projects--all while building
            long-term wealth.
          </p>

          <div className="terrayield-buttons">
            <button className="invest-button">
              Invest Now
            </button>

            <button className="contact-terrayield-button">
              Contact TerraYield
            </button>
          </div>
        </div>

        {/* LEAF LOGO */}
        <div className="terrayield-image">
          <svg viewBox="0 0 200 200" className="leaf-art">
            <path
              d="M95 175 C55 130 40 75 53 20
              C105 38 127 82 110 130
              C105 146 99 161 95 175Z"
              fill="#9DBB76"
            />

            <path
              d="M95 175 C100 120 120 75 175 55
              C182 112 145 155 95 175Z"
              fill="#83A95F"
            />

            <path
              d="M95 175 L75 75 M95 175 L150 85"
              stroke="#EAF0DB"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>

      </section>

      {/* COMPANY STATISTICS */}
      <section className="terrayield-dashboard">

        {/* REVENUE GROWTH */}
        <div className="chart-card">
          <h3>
            <span className="mini-leaf">🌿</span>
            Revenue Growth
          </h3>

          <div className="growth-chart">
            <div className="growth-y-labels">
              <span>3.0</span>
              <span>2.5</span>
              <span>2.0</span>
              <span>1.5</span>
              <span>1.0</span>
              <span>0.5</span>
              <span>0</span>
            </div>

            <div className="growth-bars">

              <div className="growth-item">
                <span>0.6</span>
                <div className="bar green-bar bar-1"></div>
                <small>2023</small>
              </div>

              <div className="growth-item">
                <span>0.9</span>
                <div className="bar green-bar bar-2"></div>
                <small>2024</small>
              </div>

              <div className="growth-item">
                <span>1.3</span>
                <div className="bar gold-bar bar-3"></div>
                <small>2025</small>
              </div>

              <div className="growth-item">
                <span>2.1</span>
                <div className="bar green-bar bar-4"></div>
                <small>2026</small>
              </div>

              <div className="growth-item">
                <span>2.8</span>
                <div className="bar dark-green-bar bar-5"></div>
                <small>2027</small>
              </div>

            </div>
          </div>
        </div>

        {/* REVENUE MIX */}
        <div className="chart-card">
          <h3>
            <span className="mini-leaf">🌿</span>
            Revenue Mix
          </h3>

          <div className="revenue-mix-content">

            <div className="pie-chart">
              <span className="pie-55">55%</span>
              <span className="pie-30">30%</span>
              <span className="pie-15">15%</span>
            </div>

            <div className="pie-legend">
              <p>
                <span className="legend-dot farm"></span>
                Farm Subscriptions
              </p>

              <p>
                <span className="legend-dot projects"></span>
                Project Fees
              </p>

              <p>
                <span className="legend-dot carbon"></span>
                Carbon & Impact Credits
              </p>
            </div>

          </div>
        </div>

        {/* FINANCIAL PERFORMANCE */}
        <div className="chart-card">
          <h3>
            <span className="mini-leaf">🌿</span>
            Financial Performance
          </h3>

          <div className="financial-chart">

            <div className="financial-y-labels">
              <span>80%</span>
              <span>60%</span>
              <span>40%</span>
              <span>20%</span>
              <span>0%</span>
              <span>-20%</span>
            </div>

            <svg
              viewBox="0 0 320 160"
              className="line-chart"
            >
              {/* Grid Lines */}
              <g className="chart-grid">
                <line x1="25" y1="20" x2="305" y2="20" />
                <line x1="25" y1="45" x2="305" y2="45" />
                <line x1="25" y1="70" x2="305" y2="70" />
                <line x1="25" y1="95" x2="305" y2="95" />
                <line x1="25" y1="120" x2="305" y2="120" />
              </g>

              {/* Gross Margin */}
              <polyline
                points="25,95 90,82 155,70 220,57 295,43"
                className="gross-line"
              />

              {/* Operating Profit */}
              <polyline
                points="25,132 90,126 155,119 220,111 295,101"
                className="profit-line"
              />

              {/* Data Points */}
              {[
                [25, 95], [90, 82], [155, 70],
                [220, 57], [295, 43]
              ].map(([x, y], i) => (
                <circle
                  key={`gross-${i}`}
                  cx={x}
                  cy={y}
                  r="3"
                  className="gross-point"
                />
              ))}

              {[
                [25, 132], [90, 126], [155, 119],
                [220, 111], [295, 101]
              ].map(([x, y], i) => (
                <circle
                  key={`profit-${i}`}
                  cx={x}
                  cy={y}
                  r="3"
                  className="profit-point"
                />
              ))}
            </svg>

            <div className="financial-years">
              <span>2023</span>
              <span>2024</span>
              <span>2025</span>
              <span>2026</span>
              <span>2027</span>
            </div>

          </div>

          <div className="line-legend">
            <span>● Gross Margin</span>
            <span>● Operating Profit</span>
          </div>
        </div>

        {/* SUSTAINABILITY IMPACT */}
        <div className="chart-card">
          <h3>
            <span className="mini-leaf">🌿</span>
            Sustainability Impact
          </h3>

          <div className="sustainability-chart">

            <div className="sustainability-y-labels">
              <span>20,000</span>
              <span>15,000</span>
              <span>10,000</span>
              <span>5,000</span>
              <span>0</span>
            </div>

            <div className="sustainability-bars">

              <div className="sustainability-group">
                <div className="sustainability-pair">
                  <div className="sustain-bar year-2026 h1"></div>
                  <div className="sustain-bar year-2027 h2"></div>
                </div>
                <small>Farmers<br />Supported</small>
              </div>

              <div className="sustainability-group">
                <div className="sustainability-pair">
                  <div className="sustain-bar year-2026 h3"></div>
                  <div className="sustain-bar year-2027 h4"></div>
                </div>
                <small>Hectares<br />Managed</small>
              </div>

              <div className="sustainability-group">
                <div className="sustainability-pair">
                  <div className="sustain-bar year-2026 h5"></div>
                  <div className="sustain-bar year-2027 h6"></div>
                </div>
                <small>Trees<br />Planted</small>
              </div>

              <div className="sustainability-group">
                <div className="sustainability-pair">
                  <div className="sustain-bar year-2026 h7"></div>
                  <div className="sustain-bar year-2027 h8"></div>
                </div>
                <small>CO₂ Avoided<br />(Tonnes)</small>
              </div>

            </div>

          </div>

          <div className="sustainability-legend">
            <span>🟢 2026</span>
            <span>🟨 2027</span>
          </div>
        </div>

      </section>

    </main>
  );
}

export default TerraYield;

