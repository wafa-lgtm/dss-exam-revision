/* The teacher's TPs: statement, her code line by line, how to answer, then practice. */
const lines=r=>`<div class="ll">${r.map(([c,t])=>`<div><code>${esc(c)}</code><span>${t}</span></div>`).join('')}</div>`;
const PLANT3=`import streamlit as st
import pandas as pd
import plotly.express as px

pay = pd.read_csv("payoffs.csv")
pro = pd.read_csv("probas_expand.csv")
fc  = pd.read_csv("Forecast.csv")
states = ["Low", "Medium", "High"]
p = dict(zip(pro["State"], pro["probas"]))          # {"Low": 0.25, ...}
fav = dict(zip(fc["state"], fc["p_favorable"]))     # P(favorable | state)
cost = 18

# EV: rows
pay["EV"] = sum(pay[s] * p[s] for s in states)
best_ev = pay["EV"].max()
best = pay.loc[pay["EV"].idxmax(), "decision"]

# EPPI: champion of each column
eppi = sum(pay[s].max() * p[s] for s in states)
evpi = eppi - best_ev

# EVSI: one round per message
with_test = 0
for says_fav in (True, False):
    joint = {s: p[s] * (fav[s] if says_fav else 1 - fav[s]) for s in states}
    with_test = with_test + max(sum(row[s] * joint[s] for s in states) for _, row in pay.iterrows())
evsi = with_test - best_ev
`;
const TPS=[
{id:'tp2',title:'TP2: table of alternatives',src:'TP2 with python instructions.pdf',parts:[
`<p><b>What she wants:</b> install pandas and streamlit, run a page that shows the cars under a budget, then customise it (your own CSV, sort by several columns, filter by state, test parameters).</p><h3>Her code, line by line</h3>`+lines([['import streamlit as st','Load Streamlit and call it st.'],['import pandas as pd','Load pandas and call it pd.'],['st.title("TP2 DSS - Buying a car")','Big title of the page.'],['df = pd.read_csv("tp2_buyingacar.csv")','Read the file into a table named df.'],['budget = st.number_input("Budget (DZD)", value=3_000_000, step=100_000)','A box for the <b>decision maker</b>. Starts at 3 million, moves by 100,000.'],['alternatives = df[df["price_dzd"] <= budget].sort_values(["price_dzd"])','Filter (the budget is a <b>constraint</b>), then sort from cheapest.'],['st.dataframe(alternatives)','Show the table.']]),
run(`import streamlit as st
import pandas as pd
st.title("TP2 DSS - Buying a car")
df = pd.read_csv("tp2_buyingacar.csv")
budget = st.number_input("Budget (DZD)", value=3_000_000, step=100_000)
alternatives = df[df["price_dzd"] <= budget].sort_values(["price_dzd"])
st.dataframe(alternatives)`),
say('<p>Task 2, "is it a full DSS?" <b>No.</b> It has data and an interface, but no model base: it only filters and sorts. It does not evaluate alternatives or recommend one. It supports the Intelligence and Design phases, not the Choice phase.</p>'),
`<h3>Task 4, sort_values</h3>`+tb(['Parameter','What it changes'],[['by','The column, or a list of columns'],['ascending','True: small to big. A list gives one direction per column'],['inplace','True: modifies df itself and returns nothing'],['kind','The sorting algorithm, rarely changed'],['na_position','"last" or "first": where empty values go']],'stack'),
code('tp2a','Task 3: add a selectbox "State" with new and used, and show only the cars under budget with that state, sorted by price then year (newest first).',`import streamlit as st
import pandas as pd
st.title("TP2 DSS - Buying a car")
df = pd.read_csv("tp2_buyingacar.csv")
budget = st.number_input("Budget (DZD)", value=3_000_000, step=100_000)
`,`import streamlit as st
import pandas as pd
st.title("TP2 DSS - Buying a car")
df = pd.read_csv("tp2_buyingacar.csv")
budget = st.number_input("Budget (DZD)", value=3_000_000, step=100_000)
state = st.selectbox("State", ["new", "used"])
alternatives = df[(df["price_dzd"] <= budget) & (df["state"] == state)]
alternatives = alternatives.sort_values(["price_dzd", "year"], ascending=[True, False])
st.dataframe(alternatives)`,`ws=[w for w in seen("w") if w["kind"] in("select","radio")]; need(ws,"No st.selectbox yet."); t=seen("table"); need(t,"No st.dataframe yet."); t=t[-1]; i=t["cols"].index("state"); v=str(ws[0]["v"]); need(all(r[i]==v for r in t["rows"]),"The table still shows cars with another state."); pr=[float(r[t["cols"].index("price_dzd")]) for r in t["rows"]]; need(pr and pr==sorted(pr),"Sort by price, cheapest first."); need(max(pr)<=3000000,"Keep the budget filter too.")`,'(condition1) & (condition2)'),
m('In <code>df.sort_values(["price_dzd"], inplace=True)</code>, what does the line give back?',['None, because df itself was modified','So never write df = df.sort_values(…, inplace=True): you would lose the table.'],['A sorted copy','That is the behaviour with inplace=False, the default.'],['An error','It is valid.'])]},
{id:'tp3',title:'TP3: dashboard with charts',src:'TP3.pdf, TP3 key answers.pdf',parts:[
`<p><b>What she wants:</b> charts instead of tables. A bar chart with a selectable criterion, a scatter, the two side by side, then a normalised grouped bar.</p><h3>Find the two mistakes</h3><p>She put errors in the code on purpose. Run it, read the message, fix, run again.</p>`,
code('tp3a','Repair this code so that the chart appears.',`import streamlit as st
import pandas as pd
import plotly.express as px
from pathlib import Path
st.title("TP3 DSS - Buying a car")
CSV = Path(__file__).parent / "tp2_buyingacar.csv"
df = pd.read_csv(CSV)
criterion0 = st.selectbox(
    "Select ",
    ["price_dzd", "brend", "model", "year", "state", "fuel", "gear"],
    index=0,
)
fig = px.bar(
    df,
    x=criterion0,
    title="Distribution of cars by " + criterion,
    labels={"price_dzd": "Price (DZD)", "label": "Car"},
    nbins=10
)
st.plotly_chart(fig)`,`import streamlit as st
import pandas as pd
import plotly.express as px
from pathlib import Path
st.title("TP3 DSS - Buying a car")
CSV = Path(__file__).parent / "tp2_buyingacar.csv"
df = pd.read_csv(CSV)
criterion0 = st.selectbox(
    "Select ",
    ["price_dzd", "brend", "model", "year", "state", "fuel", "gear"],
    index=0,
)
fig = px.bar(
    df,
    x=criterion0,
    title="Distribution of cars by " + criterion0,   # was criterion
    labels={"price_dzd": "Price (DZD)", "label": "Car"},
)                                                     # nbins removed
st.plotly_chart(fig)`,`need(seen("fig"),"No chart yet."); need(seen("w"),"Keep the selectbox.")`,'One name does not exist. One option belongs to another chart.','<p>Her key answers: <b>criterion → criterion0</b>, and <b>nbins is a parameter of px.histogram</b>, so remove it.</p>'),
say('<p>Her key answers for "what do you observe as a decision maker?":</p><ul><li>A bar chart is more visual than a table of cars × criteria, but it shows only <b>one</b> criterion.</li><li><code>st.selectbox</code> lets the decision maker switch between criteria.</li><li>The scatter shows <b>two</b> criteria together (price and year), which is better for deciding.</li></ul>'),
`<h3>Task 2, side by side</h3>`,cf('tp3b','Her answer, with holes. The two charts must have different names.',`import streamlit as st, pandas as pd, plotly.express as px
df = pd.read_csv("tp2_buyingacar.csv")
fig1 = px.bar(df, x="brend")
fig2 = px.scatter(df, x="year", y="price_dzd", text="model")
col1, col2 = st.[[columns]]([[2]])
[[col1]].plotly_chart(fig1, use_container_width=[[True]])
col2.[[plotly_chart]]([[fig2]], use_container_width=True)`),
`<h3>Task 3, the normalised chart</h3>`+lines([['def normalize(series, direction):','A function that receives a whole column.'],['if direction == "max":','Benefit: bigger is better.'],['return (series - series.min()) / (series.max() - series.min())','(x - min)/(max - min).'],['return (series.max() - series) / (series.max() - series.min())','Cost: (max - x)/(max - min).'],['df["price_dzd"] = normalize(df["price_dzd"], "max")','Replace the column by its normalised version.'],['df_melted = df.melt(id_vars="label", value_vars=[…], var_name="Criterion", value_name="Normalized score")','Wide to long: one row per car and criterion.'],['px.bar(df_melted, x="label", y="Normalized score", color="Criterion", barmode="group")','One colour per criterion, bars next to each other.']]),
trap('<p>The TP writes <code>normalize(df["price_dzd"], <r>"max"</r>)</code>. But price is a <b>cost</b>: with "max" the most expensive car gets 1, the best score. By the course rule it should be <code>"min"</code> (any word other than "max" takes the cost formula). The key answers do not mention it. If you point it out politely with the reason, it shows you understood normalisation.</p>'),
code('tp3c','Task 3 complete: add a numeric column <code>km</code> (8 values you invent), normalise price (cost), year (benefit) and km (cost), and draw the grouped bars with the three criteria.',`import streamlit as st, pandas as pd, plotly.express as px
df = pd.read_csv("tp2_buyingacar.csv")

def normalize(series, direction):
    if direction == "max":
        return (series - series.min()) / (series.max() - series.min())
    return (series.max() - series) / (series.max() - series.min())

`,`import streamlit as st, pandas as pd, plotly.express as px
df = pd.read_csv("tp2_buyingacar.csv")

def normalize(series, direction):
    if direction == "max":
        return (series - series.min()) / (series.max() - series.min())
    return (series.max() - series) / (series.max() - series.min())

df["km"] = [140000, 85000, 60000, 98000, 30000, 0, 0, 0]
df["price_dzd"] = normalize(df["price_dzd"], "min")   # cost
df["year"] = normalize(df["year"], "max")             # benefit
df["km"] = normalize(df["km"], "min")                 # cost
df_melted = df.melt(id_vars="label", value_vars=["price_dzd", "year", "km"],
                    var_name="Criterion", value_name="Normalized score")
fig = px.bar(df_melted, x="label", y="Normalized score", color="Criterion",
             barmode="group", title="Normalized criteria comparison")
st.plotly_chart(fig, use_container_width=True)`,`fs=seen("fig"); need(fs,"No chart yet."); d=fs[-1]["data"]; need(len(d)>=3,f"I expect 3 colours (criteria), I see {len(d)}. Did you add km to value_vars and color=\\"Criterion\\"?"); g={t.get("name"):t for t in d}; need("price_dzd" in g and "km" in g,"The criteria should be price_dzd, year and km."); y=g["price_dzd"]["y"]; need(max(y)<=1.0001 and min(y)>=0,"Normalise the price: values between 0 and 1."); i=[str(x) for x in g["price_dzd"]["x"]].index("Symbol 2015"); need(close(y[i],1),"Price is a cost: the cheapest car (Symbol 2015) should get 1, so use the cost direction.")`,'df["km"] = [ …8 numbers… ]'),
say('<p>Key answer for "is it more useful?": yes. One more criterion makes a more global view; the dashboard compares up to 6 criteria (1 bar, 2 scatter, 3 grouped bar). Limit: it shows, but it does not weigh or recommend.</p>')]},
{id:'tp4a',title:'TP4 part 1: security patch',src:'TP4.pdf',parts:[
`<p><b>The case:</b> push a security patch to 500,000 users now, or run a pilot first.</p>`+tb(['','Works (0.95)','Fails (0.05)'],[['<d>Global launch</d>','<o>costs 50,000</o>','<r>costs 5,000,000</r>'],['<d>Pilot test</d>','<o>100,000</o>','<o>100,000 + 10,000</o>']])+`<p>These are <b>costs</b>, so write them as negative numbers and take the maximum, or keep them positive and take the minimum.</p>`,
{t:'num',id:'tp4n1',q:'Expected cost of each choice, as positive costs. For the global launch, count 5,000,000 only if it crashes.',f:[{l:'Global launch (DZD)',a:297500,tol:2600},{l:'Pilot (DZD)',a:100500,tol:1},{l:'Decision',o:['Global launch','Pilot test'],a:'Pilot test'}],hint:'0.95 × 50,000 + 0.05 × 5,000,000',sol:'<p>Global = 0.95×50,000 + 0.05×5,000,000 = 47,500 + 250,000 = <b>297,500</b>.</p><p>Pilot = 0.95×100,000 + 0.05×110,000 = 95,000 + 5,500 = <b>100,500</b>.</p><p>The pilot costs about 3 times less on average. (If you count that the 50,000 is paid even when it crashes, Global = 300,000. I accept both; the decision is the same. State your assumption.)</p>'},
say('<p>"Are you convinced? Pros and cons." <b>Yes, pilot.</b> Global: immediate protection and cheap if it works (95%), but a rare failure is catastrophic, and reputation and lawsuits cannot be undone. Pilot: damage limited to 10,000, but users stay exposed longer and it costs 100,000 for sure. Limit of EMV: it does not price the delay or the trust lost.</p>'),
code('tp4b','Write it in Python: variables <code>emv_global</code> and <code>emv_pilot</code> as <b>negative</b> values, then <code>decision</code> with if/else, then print the decision.','p_ok = 0.95\n','p_ok = 0.95\nemv_global = p_ok * -50000 + (1 - p_ok) * -5000000\nemv_pilot = p_ok * -100000 + (1 - p_ok) * -(100000 + 10000)\nif emv_global > emv_pilot:\n    decision = "Global launch"\nelse:\n    decision = "Pilot test"\nprint(round(emv_global), round(emv_pilot), decision)','has("emv_global","emv_pilot","decision"); need(emv_global<0,"Costs should be negative here."); need(close(emv_global,-297500,2600),"emv_global should be -297500."); need(close(emv_pilot,-100500,1),"emv_pilot should be -100500: when it fails you pay 100000 + 10000."); need("pilot" in str(decision).lower(),"The larger EMV (less negative) wins: the pilot."); need("if" in SRC,"Use if / else.")','(1 - p_ok) is the probability of failure.')]},
{id:'tp4s',title:'TP4 part 2, simplified: plant, 2 states',src:'TP4 part 2 simplified.pdf',parts:[
`<p><b>The case:</b> Expand or Maintain. Demand Low 0.25 or High 0.75. The forecast costs 18 and tells the truth with probability 0.95.</p>`+tb(['','Low 0.25','High 0.75'],[['Expand','120','520'],['Maintain','180','300']]),
{t:'num',id:'tp4n2',q:'Questions 2 and 3: is the forecast worth its price of 18?',f:[{l:'How often it says low, P(says low)',a:.275,tol:.002},{l:'How often it says high, P(says high)',a:.725,tol:.002},{l:'Average with the forecast, EV with test',a:426,tol:1.5},{l:'What the forecast is worth, EVSI',a:6,tol:1.5},{l:'Buy at 18?',o:['Yes','No'],a:'No'}],hint:'P(says low) = 0.25×0.95 + 0.75×0.05.',sol:`<p><b>T</b> says low: 0.25×0.95 + 0.75×0.05 = 0.2375 + 0.0375 = <b>0.275</b>. Says high: <b>0.725</b>.</p><p><b>B</b> P(Low | says low) = 0.2375/0.275 = 0.864. P(High | says high) = 0.7125/0.725 = 0.983.</p><p><b>E</b> Says low: Expand 0.864×120 + 0.136×520 = 174.5, Maintain 196.4, so <b>Maintain</b>. Says high: Expand 513.1, Maintain 297.9, so <b>Expand</b>.</p><p><b>W</b> 0.275×196.4 + 0.725×513.1 = 54 + 372 = <b>426</b></p><p><b>S</b> 426 - 420 = <b>6</b>. It is under 18: do not buy.</p>`},
teach('<p>Compare the two versions. Here the forecast <b>changes</b> the decision (Maintain if it says low), so EVSI &gt; 0. In the full version it never changes the decision, so EVSI = 0. <b>Information has value only if it can change what you do.</b></p>'),
cf('tp4c','EV, EPPI and EVPI with pandas, on the simplified files.',`import pandas as pd
pay = pd.read_csv("payoffs_simple.csv")
pro = pd.read_csv("probas_simple.csv")
p = dict(zip(pro["State"], pro["[[probas]]"]))
states = ["Low", "High"]
pay["EV"] = [[sum]](pay[s] * p[s] for s in states)
best_ev = pay["EV"].[[max]]()
eppi = sum(pay[s].[[max]]() * p[s] for s in states)
evpi = eppi [[-]] best_ev
print(pay)
print("EVPI =", evpi)`)]},
{id:'tp4f',title:'TP4 part 2, full: plant, 3 states',src:'TP4 part 2.pdf',parts:[
tb(['','Low 0.25','Medium 0.45','High 0.30'],[['Expand','120','260','520'],['Maintain','180','240','300'],['P(favorable | state)','0.15','0.55','0.85']]),
`<p><b>Check your own solution:</b> EV 303 and 243, EPPI 318, EVPI 15, P(F) 0.54, P(U) 0.46, EVSI 0, Expand, do not buy. Two easy ways to lose marks here:</p><ul><li>Drawing favorable/unfavorable <b>after</b> the demand in the tree. The forecast comes <b>first</b>: square "buy or not", circle "favorable / unfavorable", square "Expand / Maintain", circle "Low / Medium / High".</li><li>Giving the results 373.06 and 220.76 without the Bayes lines. Show them.</li></ul>`,
{w:'fulltree'},
{t:'num',id:'tp4n3',q:'The missing Bayes lines. Forecast favorable, P(F) = 0.54.',f:[{l:'P(Low | F)',a:.0694,tol:.002},{l:'P(Medium | F)',a:.4583,tol:.003},{l:'P(High | F)',a:.4722,tol:.003},{l:'EV(Expand | F)',a:373.06,tol:1.5}],hint:'P(Low | F) = 0.25 × 0.15 / 0.54',sol:'<p>Low 0.0375/0.54 = 0.069. Medium 0.2475/0.54 = 0.458. High 0.255/0.54 = 0.472. They add up to 1.</p><p>EV(Expand | F) = 0.0694×120 + 0.4583×260 + 0.4722×520 = <b>373.06</b>.</p>'},
trap('<p>When she asks "implement in Python", your code should <b>calculate</b> the values. Typing 303, 243, 15, 0 by hand inside a chart is not an implementation. The version below reads the three CSV files and calculates everything. TP5 also requires Streamlit, not matplotlib.</p>'),
run(PLANT3+`
st.title("TP4 - Plant capacity")
st.dataframe(pay)
col1, col2 = st.columns(2)
col1.plotly_chart(px.bar(pay, x="decision", y="EV", text="EV", title="Expected value"))
info = pd.DataFrame({"indicator": ["EVPI", "EVSI", "Cost"], "value": [evpi, round(evsi, 2), cost]})
col2.plotly_chart(px.bar(info, x="indicator", y="value", text="value", title="Value of information"))
st.success(f"Decision: {best}")
st.write("Buy the forecast" if evsi > cost else "Do not buy the forecast")`),
say('<p>"Which chart is more adapted?" A <b>bar chart</b>: we compare a few separate values. Put EV on its own chart, because 303 would crush 15 and 18. A line suggests time; a pie suggests parts of a whole. Neither fits.</p>'),
code('tp4d','Your turn. The three files are here. Calculate <code>evsi</code> (name it so) and show with <code>st.write</code> the final decision about the forecast.',PLANT3.split('# EVSI')[0]+'# EVSI: write it yourself\n',PLANT3+'st.write("Buy the forecast" if evsi > cost else "Do not buy the forecast")','has("evsi"); need(close(evsi,0,.01),f"evsi should be 0 here, you have {evsi}."); need("joint" in SRC or "fav" in SRC.split("# EVSI")[-1],"Calculate it from fav, do not type 0."); need(any("not" in n["x"].lower() for n in seen("p")),"Now write the decision with st.write.")','for each message: joint = p × likelihood, then max over the decisions.')]},
{id:'tp5',title:'TP5: expected utility',src:'TP5 (Nov 17 update).pdf',parts:[
`<p><b>What she wants:</b> the TP4 case again, with U(x) = √x: utilities, EU, decision, CE, and a <b>menu</b> in the Streamlit app. The two PDFs (16 and 17 November) differ only by a spelling correction.</p><div class="path"><a class="big" href="pdf/tp5-explained.pdf" target="_blank" rel="noopener"><b>TP5 explained from zero (PDF)</b><span>10 pages: the idea, Q1 to Q4 by hand, the code block by block, then practice with solutions.</span></a><a href="pdf/tp5-solution.zip" download><b>Solution code (zip)</b><span>app.py and its two csv files. Unzip, then run: python -m streamlit run app.py</span></a></div>`,
trap('<p>This is not an official correction of TP5. The answers below were calculated and tested in Python. Compare them with yours.</p>'),
{t:'num',id:'tp5n',q:'Q1, Q2 and Q4 by hand, with a calculator. Expand 120 / 260 / 520, Maintain 180 / 240 / 300, probabilities 0.25 / 0.45 / 0.30.',f:[{l:'EU(Expand)',a:16.836,tol:.03},{l:'EU(Maintain)',a:15.522,tol:.03},{l:'CE(Expand)',a:283.44,tol:1.2},{l:'CE(Maintain)',a:240.92,tol:1.2},{l:'Q3, decision',o:['Expand','Maintain'],a:'Expand'}],hint:'√120 = 10.954, √260 = 16.125, √520 = 22.804',sol:'<p>EU(Expand) = 0.25×10.954 + 0.45×16.125 + 0.30×22.804 = <b>16.84</b>. EU(Maintain) = 0.25×13.416 + 0.45×15.492 + 0.30×17.321 = <b>15.52</b>.</p><p>CE = EU²: <b>283.4</b> and <b>240.9</b>. Risk premium: 303 - 283.4 = 19.6 and 243 - 240.9 = 2.1.</p><p>Decision: <b>Expand</b>, even for a risk-averse person, because 283.4 &gt; 240.9. But Expand has a premium about 9 times larger: it is the riskier one.</p>'},
cf('tp5a','Q1 and Q2 with numpy.',`import pandas as pd, numpy as np
pay = pd.read_csv("payoffs.csv")
p = np.array([0.25, 0.45, 0.30])
X = pay⟦"Low", "Medium", "High"⟧
U = np.[[sqrt]](X)
pay["EU"] = U [[@]] p
pay["CE"] = pay["EU"] ** [[2]]
pay["RP"] = X @ p - pay["[[CE]]"]
print(pay.round(2))`),
code('tp5b','The whole TP5: a menu in the sidebar with "Payoffs", "Expected value" and "Utility". The Utility page shows a table with EU and CE and a sentence with the decision.',`import streamlit as st
import pandas as pd
import numpy as np
pay = pd.read_csv("payoffs.csv")
p = np.array([0.25, 0.45, 0.30])
X = pay[["Low", "Medium", "High"]]
menu = st.sidebar.radio("Menu", ["Payoffs", "Expected value", "Utility"], index=2)
`,`import streamlit as st
import pandas as pd
import numpy as np
pay = pd.read_csv("payoffs.csv")
p = np.array([0.25, 0.45, 0.30])
X = pay[["Low", "Medium", "High"]]
menu = st.sidebar.radio("Menu", ["Payoffs", "Expected value", "Utility"], index=2)

if menu == "Payoffs":
    st.title("Payoffs")
    st.dataframe(pay)
elif menu == "Expected value":
    st.title("Expected value")
    pay["EV"] = X @ p
    st.dataframe(pay)
else:
    st.title("Utility, U(x) = sqrt(x)")
    pay["EU"] = np.sqrt(X) @ p
    pay["CE"] = pay["EU"] ** 2
    st.dataframe(pay)
    best = pay.loc[pay["EU"].idxmax(), "decision"]
    st.success(f"Decision: {best}")`,`need(seen("w"),"Keep the menu."); t=seen("table"); need(t,"The Utility page should show a table."); c=t[-1]["cols"]; need("EU" in c and "CE" in c,f"The table needs columns EU and CE. I see {c}."); v=[float(r[c.index("EU")]) for r in t[-1]["rows"]]; need(close(v[0],16.836,.01),f"EU of Expand should be 16.84, I see {v[0]}."); need(close(float(t[-1]["rows"][0][c.index("CE")]),283.44,.6),"CE = EU ** 2."); need(any("expand" in str(n.get("x","")).lower() for n in _flat2(VIEW) if n.get("t") in("p","box","h1","h2","h3","metric")),"Finish with a sentence that names the decision.")`,'if menu == "Payoffs": … elif … else: …')]},
{id:'tp6',title:'TP6: Pareto, ELECTRE, AHP and SAW',src:'tp6.pdf and photos of the board',hand:1,parts:[
`<p><b>What she wants:</b> three exercises by hand, no code. Exercises 1 and 2 were corrected on the board. Exercise 3 has no correction yet, so its answers here are calculated, not official.</p><h3>Exercise 1. Pareto dominance</h3>`+tb(['Laptop','RAM (GB)','Battery (h)'],[['A1','16','10'],['A2','32','8'],['A3','16','8'],['A4','32','12']])+`<p>Both are benefits: higher is better.</p>`,
{t:'num',id:'tp6a',q:'Answer the questions of the exercise.',f:[{l:'Does A1 dominate A3?',o:['Yes','No'],a:'Yes'},{l:'Does A2 dominate A1?',o:['Yes','No'],a:'No'},{l:'Pareto optimal set',o:['{A4}','{A1, A4}','{A2, A4}','{A1, A2, A4}'],a:'{A4}'}],hint:'Compare criterion by criterion: as good everywhere, and better at least once.',sol:'<p>A1 and A3 have the same RAM (16 = 16) and A1 has more battery (10 &gt; 8): <b>yes</b>.</p><p>A2 has more RAM (32 &gt; 16) but less battery (8 &lt; 10): <b>no</b>, neither dominates the other.</p><p>A4 dominates A1, A2 and A3, so the Pareto set is <b>{A4}</b>.</p>'},
say('<p>"A4 is at least as good as every other laptop on both criteria and strictly better on at least one. It dominates A1, A2 and A3. The Pareto optimal set is {A4}, so we choose A4: no weights are needed."</p>'),
`<h3>Exercise 2. ELECTRE</h3><p>Thresholds c = 0.6 and d = 0.3. The new method: visit the stations <a href="#s-con">Concordance</a>, <a href="#s-dis">Discordance</a> and <a href="#s-ker">Kernel</a> first if it is not clear.</p>`+tb(['','c1','c2','c3','c4'],[['a1','10','12','11','11'],['a2','24','15','5','16'],['a3','5','4','8','5'],['a4','20','18','6','15'],['<b>Weight</b>','<c>0.1</c>','<c>0.4</c>','<c>0.3</c>','<c>0.2</c>']]),
{t:'num',id:'tp6b',q:'Question 1. Concordance.',f:[{l:'C(a1,a2)',a:.3},{l:'C(a1,a3)',a:1},{l:'C(a2,a1)',a:.7},{l:'C(a3,a1)',a:0},{l:'C(a4,a2)',a:.7},{l:'C(a2,a4)',a:.3}],hint:'C(a4,a2): where is a4 at least as good as a2? On c2 and c3.',sol:tb(['C','a1','a2','a3','a4'],[['a1','-','0.3','<b>1</b>','0.3'],['a2','<b>0.7</b>','-','<b>0.7</b>','0.3'],['a3','0','0.3','-','0.3'],['a4','<b>0.7</b>','<b>0.7</b>','<b>0.7</b>','-']])+'<p>Example: C(a4,a2) = c2 + c3 = 0.4 + 0.3 = 0.7. In bold: at least 0.6.</p>'},
{t:'num',id:'tp6c',q:'Question 2. Discordance.',f:[{l:'Range α',a:20},{l:'D(a1,a2)',a:.7},{l:'D(a2,a1)',a:.3},{l:'D(a4,a1)',a:.25},{l:'D(a4,a2)',a:.2},{l:'D(a3,a4)',a:.75}],hint:'α = biggest number of the table minus smallest = 24 - 4.',sol:tb(['D','a1','a2','a3','a4'],[['a1','-','14/20 = 0.7','<b>0</b>','10/20 = 0.5'],['a2','<b>6/20 = 0.3</b>','-','<b>3/20 = 0.15</b>','<b>3/20 = 0.15</b>'],['a3','8/20 = 0.4','19/20 = 0.95','-','15/20 = 0.75'],['a4','<b>5/20 = 0.25</b>','<b>4/20 = 0.2</b>','<b>2/20 = 0.1</b>','-']])+'<p>In bold: at most 0.3. The board has 0 for D(a4,a3). It is 0.1, because a3 is ahead on c3 (8 against 6). It passes in both cases, so nothing else changes.</p>'},
{t:'num',id:'tp6d',q:'Questions 3 to 5. Which pairs pass both tests, and what is the kernel?',f:[{l:'a2 outranks a1?',o:['Yes','No'],a:'Yes'},{l:'a2 outranks a4?',o:['Yes','No'],a:'No'},{l:'a4 outranks a2?',o:['Yes','No'],a:'Yes'},{l:'Kernel',o:['{a4}','{a2}','{a2, a4}','{a1}'],a:'{a4}'}],hint:'a2 against a4: D = 0.15 is fine, but C(a2,a4) = 0.3.',sol:'<p>C ≥ 0.6: (a1,a3), (a2,a1), (a2,a3), (a4,a1), (a4,a2), (a4,a3).<br>D ≤ 0.3: (a1,a3), (a2,a1), (a2,a3), (a2,a4), (a4,a1), (a4,a2), (a4,a3).<br>In both: <b>(a1,a3), (a2,a1), (a2,a3), (a4,a1), (a4,a2), (a4,a3)</b>.</p><p>Nobody outranks a4, so the kernel is <b>{a4}</b>.</p>'},
{w:'outrank',d:'tp6'},
trap('<p><b>The board says kernel = {a2}.</b> But the list on the same board contains (a4,a2), which means a4 outranks a2, and the drawing has this arrow the other way, from a2 to a4. For a2 to outrank a4, C(a2,a4) would have to be at least 0.6, and it is 0.3. So the calculation gives <b>{a4}</b>. It looks like an arrow drawn backwards: <b>ask the teacher before the exam</b>.</p>'),
say('<p>"The pairs that satisfy C ≥ 0.6 and D ≤ 0.3 are (a1,a3), (a2,a1), (a2,a3), (a4,a1), (a4,a2) and (a4,a3). No action outranks a4, so the kernel is {a4} and a4 is the good action."</p>'),
`<h3>Exercise 3. AHP, then SAW</h3><p>A server to buy. Price is a cost, power and energy efficiency are benefits.</p>`+tb(['','Price','Power','Energy'],[['Price','1','3','5'],['Power','1/3','1','2'],['Energy','1/5','1/2','1']])+`<p>Given: λmax ≈ 3.004, n = 3, RI = 0.58.</p>`,
{t:'num',id:'tp6e',q:'Step 1. The weights and the consistency.',f:[{l:'Weight of price',a:.648,tol:.006},{l:'Weight of power',a:.23,tol:.006},{l:'Weight of energy',a:.122,tol:.006},{l:'CI',a:.002,tol:.0006},{l:'CR acceptable?',o:['Yes','No'],a:'Yes'}],hint:'Cube root of the product of each row, then divide by the sum. CI = (3.004 - 3) / 2.',sol:'<p>∛(1×3×5) = 2.466, ∛(1/3×1×2) = 0.874, ∛(1/5×1/2×1) = 0.464. Sum = 3.804.</p><p>Weights: <b>0.648, 0.230, 0.122</b>.</p><p>CI = 0.004/2 = <b>0.002</b>. CR = 0.002/0.58 = <b>0.0034 &lt; 0.10</b>: acceptable.</p>'},
tb(['Server','Price ($)','Power /100','Energy /10'],[['A','5,000','80','7'],['B','4,000','90','6'],['C','6,000','95','9']]),
{t:'num',id:'tp6f',q:'Step 2. Min-max, then the SAW scores.',f:[{l:'r(price) of A',a:.5},{l:'r(power) of B',a:.667,tol:.006},{l:'r(energy) of A',a:.333,tol:.006},{l:'V(A)',a:.365,tol:.01},{l:'V(B)',a:.801,tol:.01},{l:'V(C)',a:.352,tol:.01},{l:'Ranking',o:['B, A, C','B, C, A','C, B, A','A, B, C'],a:'B, A, C'}],hint:'Price is a cost: (max - x)/(max - min).',sol:tb(['','Price','Power','Energy','V'],[['A','1000/2000 = 0.5','0','1/3 = 0.333','0.648×0.5 + 0.122×0.333 = <b>0.365</b>'],['B','1','10/15 = 0.667','0','0.648 + 0.230×0.667 = <b>0.801</b>'],['C','0','1','1','0.230 + 0.122 = <b>0.352</b>']])+'<p>Ranking: <b>B, A, C</b>. A and C are very close, B wins clearly.</p>'}]}
];
TPS.forEach(l=>l.parts.forEach((p,i)=>{if(p.t){p.id=p.id||l.id+'q'+i;p.from=l.title}}));
