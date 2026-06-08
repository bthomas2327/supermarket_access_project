import './App.css';

const findings = [
  { label: "Tracts analyzed", value: "72,027" },
  { label: "Low-access tracts", value: "37.9%" },
  { label: "Top predictor (tree)", value: "No-vehicle share" },
  { label: "Income significance", value: "Not significant" },
];

const modelRows = [
  { variable: "No-vehicle share", logitOR: "0.001", direction: "↑ risk", treeImp: "69.0%", sig: true },
  { variable: "Hispanic share", logitOR: "0.344", direction: "↓ risk", treeImp: "14.4%", sig: true },
  { variable: "Log median income", logitOR: "0.994", direction: "—", treeImp: "11.9%", sig: false },
  { variable: "Non-Hispanic Black share", logitOR: "2.324", direction: "↑ risk", treeImp: "4.7%", sig: true },
];

const figures = [
  { src: "/outcome_bar.png", caption: "Figure 1. Share of tracts classified as low-access vs. not.", section: "data" },
  { src: "/low_access_by_income_quintile.png", caption: "Figure 2. Low-access rate by tract income quintile.", section: "data" },
  { src: "/low_access_vs_no_vehicle.png", caption: "Figure 3. Low-access rate vs. no-vehicle share.", section: "data" },
  { src: "/logit_odds_ratios.png", caption: "Figure 4. Logistic regression odds ratios (95% CI).", section: "results" },
  { src: "/tree_feature_importance_bar.png", caption: "Figure 5. Decision tree feature importance scores.", section: "results" },
  { src: "/decision_tree_plot.png", caption: "Figure 6. Fitted decision tree structure.", section: "results" },
];

function NavBar() {
  return (
    <nav className="navbar">
      <span className="nav-brand">Supermarket Access</span>
      <ul className="nav-links">
        {["question","data","method","results","takeaway"].map((id) => (
          <li key={id}><a href={`#${id}`}>{id.charAt(0).toUpperCase() + id.slice(1)}</a></li>
        ))}
      </ul>
    </nav>
  );
}

function Section({ id, label, title, children }) {
  return (
    <section id={id} className="section">
      <div className="section-inner">
        <span className="section-label">{label}</span>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Fig({ src, caption }) {
  return (
    <figure className="figure">
      <img src={src} alt={caption} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function App() {
  const dataFigs = figures.filter((f) => f.section === "data");
  const resultFigs = figures.filter((f) => f.section === "results");

  return (
    <div className="app">
      <NavBar />

      <header className="hero">
        <div className="hero-inner">
          <p className="hero-eyebrow">USDA Food Access · ACS 2019 · 72,027 Census Tracts</p>
          <h1>Who Lacks Supermarket Access—<br />and Why?</h1>
          <p className="hero-sub">
            Income alone doesn&apos;t explain low supermarket access across U.S. census tracts.
            Transportation access and tract composition tell a more complete story.
          </p>
          <div className="stat-strip">
            {findings.map((f) => (
              <div className="stat-card" key={f.label}>
                <span className="stat-value">{f.value}</span>
                <span className="stat-label">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <Section id="question" label="01 · Question" title="Research Question">
        <p>
          To what extent do <strong>income</strong>, <strong>car access</strong>, and{" "}
          <strong>demographic composition</strong> predict low supermarket accessibility
          across U.S. census tracts?
        </p>
        <p>
          The common narrative frames food deserts primarily as a poverty problem. But poverty
          and car ownership are not perfectly correlated, and the demographics of low-access
          tracts vary considerably. This project tests whether income remains predictive once
          transportation access and composition enter the model.
        </p>
      </Section>

      <Section id="data" label="02 · Data" title="Data Sources & Descriptives">
        <p>
          Two sources are merged at the census-tract level using FIPS GEOIDs. The USDA Food
          Access Research Atlas (2019) provides the outcome variable <code>LA1and10</code>,
          which flags tracts where a significant share of residents live more than 1 mile
          (urban) or 10 miles (rural) from the nearest supermarket. The ACS 5-year estimates
          (2019) provide the predictors—median household income, vehicle availability, and
          racial/ethnic composition.
        </p>
        <div className="figure-grid">
          {dataFigs.map((f) => <Fig key={f.src} {...f} />)}
        </div>
        <div className="callout">
          <strong>Key descriptive finding:</strong> Low-access rates don&apos;t fall
          monotonically with income quintile, hinting that other factors are at play.
        </div>
      </Section>

      <Section id="method" label="03 · Method" title="Modeling Strategy">
        <p>
          Two complementary classifiers were fit on the same 72,027-tract sample to predict
          the binary low-access outcome.
        </p>
        <div className="method-cards">
          <div className="method-card">
            <h3>Logistic Regression</h3>
            <p>
              Estimates the log-odds of low access from log median income, no-vehicle share,
              non-Hispanic Black share, and Hispanic share. Odds ratios and 95% confidence
              intervals are reported.
            </p>
          </div>
          <div className="method-card">
            <h3>Decision Tree Classifier</h3>
            <p>
              A CART decision tree fit to the same feature set. Gini-based feature importance
              scores identify which variables drive splits most consistently. Test accuracy
              provides a comparable benchmark.
            </p>
          </div>
        </div>
        <p>
          Logistic regression provides interpretable direction and significance; the decision
          tree provides nonlinear feature ranking and a visual split structure.
        </p>
      </Section>

      <Section id="results" label="04 · Results" title="Model Results">
        <p>
          Both models converge on the same story: transportation access, not income, is the
          dominant predictor of low supermarket access.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Variable</th>
                <th>Logit Odds Ratio</th>
                <th>Direction</th>
                <th>Tree Importance</th>
                <th>Significant?</th>
              </tr>
            </thead>
            <tbody>
              {modelRows.map((r) => (
                <tr key={r.variable} className={!r.sig ? "insig" : ""}>
                  <td>{r.variable}</td>
                  <td>{r.logitOR}</td>
                  <td>{r.direction}</td>
                  <td>{r.treeImp}</td>
                  <td>{r.sig ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="figure-grid">
          {resultFigs.map((f) => <Fig key={f.src} {...f} />)}
        </div>
        <div className="callout">
          <strong>Income finding:</strong> Log median income has an odds ratio of 0.994
          (p = 0.79)—statistically indistinguishable from 1.0 once transportation and
          composition are controlled.
        </div>
      </Section>

      <Section id="takeaway" label="05 · Takeaway" title="What This Means">
        <div className="takeaway-box">
          <p>
            Across U.S. census tracts, <strong>low supermarket access is not well explained
            by tract income alone</strong> once transportation access and demographic
            composition are included.
          </p>
          <p>
            The decision tree assigns <strong>69% of its explanatory weight</strong> to
            no-vehicle share—far more than any other variable. The logistic regression
            confirms this: the no-vehicle coefficient is large and highly significant, while
            income is near zero and insignificant.
          </p>
          <p>
            These findings suggest that policies aimed at food access should prioritize{" "}
            <strong>transportation infrastructure and car-ownership barriers</strong>{" "}
            alongside income-based interventions. A tract can be high-income on average and
            still have many households unable to reach a supermarket without a car.
          </p>
        </div>
      </Section>

      <footer className="footer">
        <p>Data: USDA Food Access Research Atlas 2019 · ACS 5-Year Estimates 2019 · Analysis: Python / scikit-learn / statsmodels</p>
        <p>Bryce Thomas · 2026</p>
      </footer>
    </div>
  );
}
