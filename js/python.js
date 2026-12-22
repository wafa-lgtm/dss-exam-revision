/* Python from zero, always with DSS examples. {run:code} is a live demo. */
const code=(id,q,start,sol,check,hint,why)=>({t:'code',id,q,start,sol,check,hint,why}),cf=(id,q,c,why)=>({t:'cfill',id,q,code:c,why}),out=(id,c,a,why)=>({t:'out',id,q:'What does this print? Think first, then type it.',code:c,a,why}),run=c=>({run:c});
const PYL=[
{id:'p1',title:'print and variables',goal:'Store a value, show a value.',parts:[
`<p>Python reads your file from top to bottom, one line at a time. A <b>variable</b> is a labelled box. <code>=</code> means "put this in the box", not "is equal to".</p>`,run(`# a line that starts with # is a note for humans
p_rain = 0.4
gain = 5
print(p_rain)
print("gain:", gain)`),
hook('<p>Read <code>x = 5</code> from right to left: "take 5, put it in x".</p>'),`<ul><li>Text goes between quotes: <code>"Expand"</code>. Names do not.</li><li>A name has no space and no accent: <code>p_rain</code>.</li><li>Capital letters matter: <code>Gain</code> and <code>gain</code> are two boxes.</li></ul>`,
out('p1a','x = 10\nx = 25\nprint(x)','25','The box holds one value. The second line replaced the 10.'),
cf('p1b','Store the budget and print it.','budget [[=]] 3000000\n[[print]](budget)'),
code('p1c','Create a variable <code>price</code> equal to 2450000 and a variable <code>car</code> equal to the text <code>Grand i10</code>, then print both.','# write below\n','price = 2450000\ncar = "Grand i10"\nprint(car, price)','has("price","car"); need(price==2450000,"price should be 2450000, without quotes or spaces."); need(car=="Grand i10","car should be exactly the text Grand i10."); need("2450000" in OUT and "Grand i10" in OUT,"The variables are right. Now print both.")','Text needs quotes, numbers do not.')]},
{id:'p2',title:'Calculate',goal:'Write EV with + - * /, and round.',parts:[
`<p><code>+</code> <code>-</code> <code>*</code> <code>/</code> work as on a calculator. Power is <code>**</code>, so a square root is <code>x ** 0.5</code>. Multiplication is done before addition.</p>`,run(`ev_umbrella = 0.4 * 5 + 0.6 * -2
print(ev_umbrella)
print(round(ev_umbrella, 2))   # keep 2 decimals
print(400 ** 0.5)              # square root
print(3_000_000)               # _ only helps the eye`),
trap('<p>Python writes decimals with a <b>point</b>, never a comma. <code>0,4</code> is not 0.4 in Python. It makes two numbers.</p><p>You may see <code>0.8000000000000002</code> or similar. It is normal; use <code>round</code>.</p>'),
out('p2a','print(2 + 3 * 4)\nprint((2 + 3) * 4)','14\n20','* goes first unless there are parentheses.'),
code('p2b','EV of "no umbrella": -10 with probability 0.4, and 4 with probability 0.6. Store it in <code>ev_no</code> and print it.','','ev_no = 0.4 * -10 + 0.6 * 4\nprint(round(ev_no, 2))','has("ev_no"); need(close(ev_no,-1.6),"ev_no should be -1.6. Check the minus sign."); need(OUT.strip(),"Good value. Now print it.")','0.4 * -10 + …'),
code('p2c','The best EV is 303 and EPPI is 318. Calculate <code>evpi</code>, then the square root of 400 in <code>u</code>.','best_ev = 303\neppi = 318\n','best_ev = 303\neppi = 318\nevpi = eppi - best_ev\nu = 400 ** 0.5\nprint(evpi, u)','has("evpi","u"); need(close(evpi,15),"evpi = eppi - best_ev."); need(close(u,20),"The square root is ** 0.5.")','EVPI = EPPI - best EV.')]},
{id:'p3',title:'Text and f-strings',goal:'Write a clean sentence with a result inside.',parts:[
`<p>Put the letter <code>f</code> before the quotes and variables inside <code>{ }</code>.</p>`,run(`name = "Medium"
ev = 11.5
print(f"Best decision: {name} with EV = {ev}")
print(f"Two decimals: {10/3:.2f}")
print(f"With separators: {480000:,} DZD")`),
trap('<p><code>"EV = " + 11.5</code> is an error, because text and number do not add. That is why we use f-strings.</p>'),
cf('p3a','Print <code>EV = 0.80</code> with two decimals.','ev = 0.8\nprint([[f]]"EV = {ev[[:.2f]]}")','<p><code>:.2f</code> means "a number with 2 digits after the point".</p>'),
code('p3b','With the variables given, print exactly: <code>Choose Expand (EV = 303)</code>','best = "Expand"\nev = 303\n','best = "Expand"\nev = 303\nprint(f"Choose {best} (EV = {ev})")','need(OUT.strip()=="Choose Expand (EV = 303)","I expect exactly:  Choose Expand (EV = 303)   and you printed:  "+OUT.strip()[:80]); need("{best}" in SRC.replace(" ",""),"Right text, but use the variables inside an f-string.")','print(f"… {best} …")')]},
{id:'p4',title:'Lists',goal:'Keep several payoffs in one box.',parts:[
`<p>A list is a row of boxes in <code>[ ]</code>. Positions start at <b>0</b>.</p>`,run(`payoffs = [120, 260, 520]
print(payoffs[0])    # first
print(payoffs[-1])   # last
print(len(payoffs), sum(payoffs), max(payoffs), min(payoffs))
payoffs.append(600)  # add at the end
print(payoffs)`),
hook('<p>Position 0 is the <b>ground floor</b>. The first floor you visit is number 0.</p>'),
out('p4a','p = [0.25, 0.45, 0.30]\nprint(p[1])\nprint(len(p))','0.45\n3','[1] is the second item.'),
cf('p4b','Best payoff of the Low column (values 120 and 180).','low = [120, 180]\nbest = [[max]](low)\nprint(best)','<p>This is one champion of EPPI.</p>'),
code('p4c','Regrets of the column High = [8, 15, 22] in the sports complex. Create <code>best</code> with the maximum, then <code>regret_medium</code> = best minus the second value.','high = [8, 15, 22]\n','high = [8, 15, 22]\nbest = max(high)\nregret_medium = best - high[1]\nprint(regret_medium)','has("best","regret_medium"); need(best==22,"best should be max(high)."); need(regret_medium==7,"The second item is high[1], so 22 - 15."); need("high[1]" in SRC.replace(" ",""),"Use high[1] instead of typing 15.")','The second item has index 1.')]},
{id:'p5',title:'Dictionaries',goal:'Give a name to each value: a payoffs table.',parts:[
`<p>A dictionary stores <b>key: value</b> pairs in <code>{ }</code>. You search by name, not by position.</p>`,run(`ev = {"Small": 8, "Medium": 11.5, "Large": 10.45}
print(ev["Medium"])
ev["Huge"] = 3            # add a pair
print(ev)

payoffs = {"Expand": [120, 260, 520], "Maintain": [180, 240, 300]}
print(payoffs["Expand"][2])   # Expand, third state`),
hook('<p>A list is a <b>queue</b> (number 0, 1, 2). A dictionary is a <b>phone book</b> (name gives number).</p>'),
out('p5a','d = {"Low": 0.35, "High": 0.65}\nprint(d["High"])\nprint(len(d))','0.65\n2','Two pairs, so length 2.'),
code('p5b','Create the dictionary <code>payoffs</code>: "Take" has the list 5, -2 and "Leave" has the list -10, 4. Then print the payoff of "Leave" when it rains (the first value).','','payoffs = {"Take": [5, -2], "Leave": [-10, 4]}\nprint(payoffs["Leave"][0])','has("payoffs"); need(payoffs=={"Take":[5,-2],"Leave":[-10,4]},"Check keys and lists: {\\"Take\\": [5, -2], \\"Leave\\": [-10, 4]}"); need(OUT.strip().endswith("-10"),"Now print payoffs[\\"Leave\\"][0].")','{"name": [a, b], …}')]},
{id:'p6',title:'if, elif, else',goal:'Let the program decide.',parts:[
`<p>After <code>if condition:</code> the lines moved 4 spaces to the right run only when the condition is true.</p>`,run(`evpi = 15
cost = 18
if evpi > cost:
    print("Information may be worth it")
elif evpi == cost:
    print("Indifferent")
else:
    print("Do not buy")`),
trap('<p><code>=</code> puts a value in a box. <code>==</code> asks "are they equal?". And never forget the <b>:</b> at the end.</p>'),
cf('p6a','Consistency check of AHP.','cr = 0.003\n[[if]] cr < 0.10[[:]]\n    print("consistent")\n[[else]]:\n    print("revise the matrix")'),
code('p6b','Given <code>emv</code> and <code>ce</code>, create the variable <code>attitude</code>: "averse" if ce is smaller than emv, "neutral" if equal, "seeker" otherwise.','emv = 200\nce = 100\n','emv = 200\nce = 100\nif ce < emv:\n    attitude = "averse"\nelif ce == emv:\n    attitude = "neutral"\nelse:\n    attitude = "seeker"\nprint(attitude)',`has("attitude"); need(attitude=="averse","With ce = 100 and emv = 200, attitude should be averse.")
import re
for c,w in ((200,"neutral"),(300,"seeker")):
    d={}; exec(re.sub(r"(?m)^ce\\s*=.*$",f"ce = {c}",SRC),d); need(d.get("attitude")==w,f"I tested with ce = {c}: it should give {w}, you give {d.get('attitude')}.")`,'if ce < emv: … elif ce == emv: … else: …')]},
{id:'p7',title:'for loops',goal:'Repeat a calculation: this is the Σ of your formulas.',parts:[
`<p><code>for</code> takes the items one by one. <code>zip</code> walks through two lists together, like closing a zipper.</p>`,run(`probas  = [0.25, 0.45, 0.30]
payoffs = [120, 260, 520]

ev = 0                          # start the total at 0
for p, x in zip(probas, payoffs):
    ev = ev + p * x             # add one branch
    print(p, "x", x, "-> total", ev)
print("EV =", ev)`),
hook('<p><b>Σ is a for loop.</b> Every time you see Σ in the course: total = 0, loop, add. Say "zero, walk, add".</p>'),
out('p7a','total = 0\nfor x in [1, 2, 3]:\n    total = total + x\nprint(total)','6','print is not indented, so it runs once, after the loop.'),
cf('p7b','EV of "take the umbrella".','p = [0.4, 0.6]\nx = [5, -2]\nev = [[0]]\n[[for]] a, b in [[zip]](p, x)[[:]]\n    ev = ev + a [[*]] b\nprint(round(ev, 2))'),
code('p7c','Print the EV of every alternative with a loop on the dictionary, in the form <code>Small 8.0</code>. Tip: <code>for name, xs in payoffs.items():</code>','p = [0.35, 0.65]\npayoffs = {"Small": [8, 8], "Medium": [5, 15], "Large": [-11, 22]}\n','p = [0.35, 0.65]\npayoffs = {"Small": [8, 8], "Medium": [5, 15], "Large": [-11, 22]}\nfor name, xs in payoffs.items():\n    ev = 0\n    for a, b in zip(p, xs):\n        ev = ev + a * b\n    print(name, round(ev, 2))','for n,v in (("Small","8"),("Medium","11.5"),("Large","10.45")):\n    need(any(l.strip().startswith(n) and v in l for l in OUT.splitlines()),f"I do not see a line for {n} with {v}. Did you put ev = 0 INSIDE the first loop?")\nneed("for" in SRC,"Use a loop.")','ev = 0 must restart for each alternative.')]},
{id:'p8',title:'Functions',goal:'Write a formula once, use it everywhere.',parts:[
`<p><code>def</code> creates a machine: ingredients enter in <code>( )</code>, the result leaves with <code>return</code>.</p>`,run(`def expected_value(probas, outcomes):
    total = 0
    for p, x in zip(probas, outcomes):
        total = total + p * x
    return total

print(expected_value([0.4, 0.6], [5, -2]))
print(expected_value([0.4, 0.6], [-10, 4]))`),
trap('<p><code>print</code> shows on the screen. <code>return</code> gives the value back so you can use it later. Exam functions nearly always need <b>return</b>.</p>'),
out('p8a','def f(x):\n    return x * 2\n\nprint(f(3) + 1)','7','f(3) gives 6, then + 1.'),
cf('p8b','The EVPI function.','[[def]] evpi(eppi, evs):\n    [[return]] eppi - [[max]](evs)\n\nprint(evpi(17.1, [8, 11.5, 10.45]))'),
code('p8c','Write <code>normalize(x, mn, mx, kind)</code>: min-max. If kind is "benefit" use (x-min)/(max-min), otherwise (max-x)/(max-min).','def normalize(x, mn, mx, kind):\n    ','def normalize(x, mn, mx, kind):\n    if kind == "benefit":\n        return (x - mn) / (mx - mn)\n    return (mx - x) / (mx - mn)\n\nprint(normalize(2800000, 2500000, 3000000, "cost"))','has("normalize"); r=normalize(6,4,8,"benefit"); need(r is not None,"Your function gives back nothing. Use return."); need(close(r,.5),"benefit, x=6, min=4, max=8 should be 0.5."); need(close(normalize(2800000,2500000,3000000,"cost"),.4),"cost, x=2.8M should be 0.4: (max - x)/(max - min).")','Two returns: one inside the if, one after.')]},
{id:'p9',title:'Shortcuts',goal:'Read the compact style found in real code.',parts:[
`<p>A <b>comprehension</b> is a for loop written inside brackets.</p>`,run(`p = [0.25, 0.45, 0.30]
x = [120, 260, 520]
print([v ** 0.5 for v in [400, 100]])        # utilities
print(sum(a * b for a, b in zip(p, x)))      # EV in one line

ev = {"Small": 8, "Medium": 11.5, "Large": 10.45}
best = max(ev, key=ev.get)                   # the NAME of the best
print(best, ev[best])
print(sorted(ev, key=ev.get, reverse=True))  # ranking`),
hook('<p><code>max(ev)</code> compares the names (alphabet). <code>max(ev, key=ev.get)</code> compares the values. Say "max by value: <b>key equals get</b>".</p>'),
out('p9a','print([n * 10 for n in [1, 2, 3]])','[10, 20, 30]','Each item is multiplied by 10.'),
cf('p9b','Expected utility with U = √x, in one line.','p = [0.5, 0.5]\nx = [400, 0]\neu = [[sum]](a * b [[** 0.5|**0.5]] for a, b in [[zip]](p, x))\nprint(eu)','<p>10.0, as in your teacher\'s alternative A.</p>'),
code('p9c','From <code>eol</code>, find the name of the alternative with the <b>smallest</b> regret in <code>best</code>.','eol = {"Small": 9.1, "Medium": 5.6, "Large": 6.65}\n','eol = {"Small": 9.1, "Medium": 5.6, "Large": 6.65}\nbest = min(eol, key=eol.get)\nprint(best)','has("best"); need(best=="Medium","best should be the name Medium. Use min with key."); need("min" in SRC,"Use min(...).")','min(eol, key=…)')]},
{id:'p10',title:'pandas: tables',goal:'Open a CSV and look at it. Start of TP2.',parts:[
`<p><b>pandas</b> gives you a <b>DataFrame</b>, a table like Excel. The file <code>tp2_buyingacar.csv</code> here is a sample I made with the columns of your TP3 code (label, brend, model, year, price_dzd, fuel, gear, state).</p>`,run(`import pandas as pd
df = pd.read_csv("tp2_buyingacar.csv")
print(df.head(3))            # first 3 rows
print(df.shape)              # (rows, columns)
print(df["price_dzd"].min()) # one column, then a function
print(df.loc[0, "model"])    # row 0, column model`),
hook('<p><code>df["price_dzd"]</code>: the table, open the drawer named price. Quotes, because it is a name.</p>'),
cf('p10a','The opening of nearly every TP.','import [[pandas]] as [[pd]]\ndf = pd.[[read_csv]]("tp2_buyingacar.csv")\nprint(df.[[head]](2))'),
code('p10b','Build the payoffs table of TP4 yourself: a DataFrame <code>df</code> with the columns decision (Expand, Maintain), Low (120, 180), High (520, 300).','import pandas as pd\ndf = pd.DataFrame({\n    "decision": ["Expand", "Maintain"],\n\n})\nprint(df)','import pandas as pd\ndf = pd.DataFrame({\n    "decision": ["Expand", "Maintain"],\n    "Low": [120, 180],\n    "High": [520, 300],\n})\nprint(df)','has("df"); need(list(df.columns)==["decision","Low","High"],f"Columns should be decision, Low, High. You have {list(df.columns)}."); need(list(df.Low)==[120,180] and list(df.High)==[520,300],"Check the numbers.")','"Low": [120, 180],')]},
{id:'p11',title:'pandas: filter, sort, new column',goal:'Everything TP2 asks.',parts:[
run(`import pandas as pd
df = pd.read_csv("tp2_buyingacar.csv")

cheap = df[df["price_dzd"] <= 3_000_000]                 # filter
new   = df[(df["price_dzd"] <= 3_000_000) & (df["state"] == "new")]
print(new[["label", "price_dzd"]])

print(cheap.sort_values(["year", "price_dzd"], ascending=[False, True])[["label","year","price_dzd"]])

df["age"] = 2026 - df["year"]                            # new column
print(df[["label", "age"]].head(3))`),
hook('<p>The filter reads as a question inside the table: <code>df[ which rows? ]</code>. The inside gives True or False for each row, and only True stays.</p>'),
trap('<p>With two conditions, use <code>&amp;</code> (and) or <code>|</code> (or), and put <b>each condition in parentheses</b>.</p>'),
cf('p11a','Cars under the budget, cheapest first (TP2, task 2).','import pandas as pd\ndf = pd.read_csv("tp2_buyingacar.csv")\nbudget = 3_000_000\nalternatives = df[df["price_dzd"] [[<=]] budget].[[sort_values]](["price_dzd"])\nprint(alternatives⟦"label","price_dzd"⟧)'),
code('p11b','TP2 task 3. Put in <code>result</code> the <b>used</b> cars under 3,000,000, sorted by year (newest first) then price (cheapest first).','import pandas as pd\ndf = pd.read_csv("tp2_buyingacar.csv")\n','import pandas as pd\ndf = pd.read_csv("tp2_buyingacar.csv")\nresult = df[(df["price_dzd"] <= 3_000_000) & (df["state"] == "used")]\nresult = result.sort_values(["year", "price_dzd"], ascending=[False, True])\nprint(result[["label", "year", "price_dzd"]])','has("result"); need((result.state=="used").all(),"There are still cars that are not used."); need((result.price_dzd<=3000000).all(),"Some cars are over the budget."); need(len(result)==4,f"I expect 4 cars, you have {len(result)}."); need(list(result.year)==[2021,2019,2018,2015],"The order is wrong: newest first means ascending False for year.")','ascending=[False, True]')]},
{id:'p12',title:'Streamlit',goal:'Turn a script into a web page for the decision maker.',parts:[
`<p>Each <code>st.something</code> adds one thing to the page. <b>When the user touches a control, the whole script runs again from the top</b>. That is the only thing to understand.</p>`,run(`import streamlit as st
import pandas as pd

st.title("TP2 DSS - Buying a car")
df = pd.read_csv("tp2_buyingacar.csv")
budget = st.number_input("Budget (DZD)", value=3_000_000, step=100_000)
state = st.selectbox("State", ["all", "new", "used"])
alternatives = df[df["price_dzd"] <= budget].sort_values(["price_dzd"])
if state != "all":
    alternatives = alternatives[alternatives["state"] == state]
st.metric("Cars found", len(alternatives))
st.dataframe(alternatives)`),
`<p>Change the budget in the preview and watch. On your computer, the same file runs with <code>python -m streamlit run app.py</code>. (This page uses a small imitation of Streamlit, enough for your TPs. The real one has more options.)</p>`,
tb(['You want','You write'],[['Title, text','st.title("…"), st.write("…")'],['Table','st.dataframe(df)'],['Number from the user','st.number_input("Label", value=…, step=…)'],['Choice from a list','st.selectbox("Label", [ … ], index=0)'],['Menu on the left','st.sidebar.radio("Menu", [ … ])'],['Side by side','col1, col2 = st.columns(2)'],['Chart','st.plotly_chart(fig)'],['Big number','st.metric("EV", 303)']],'stack'),
cf('p12a','A selectbox that starts on the first option.','import streamlit as [[st]]\nc = st.[[selectbox]]("Criterion", ["price", "year"], [[index]]=0)\nst.[[write]](c)'),
code('p12b','Write a page with a title, a number input named "Probability of rain" (value 0.4), and a metric "EV umbrella" that shows 5p - 2(1-p).','import streamlit as st\n','import streamlit as st\nst.title("Umbrella")\np = st.number_input("Probability of rain", value=0.4, step=0.1)\nev = p * 5 + (1 - p) * -2\nst.metric("EV umbrella", round(ev, 2))','need(seen("h1"),"No st.title yet."); need(any(w["kind"] in("number","slider") for w in seen("w")),"No st.number_input yet."); ms=seen("metric"); need(ms,"No st.metric yet."); need(ms[0]["x"].startswith("0.8"),"With p = 0.4 the metric should be 0.8. You show "+ms[0]["x"])','p = st.number_input("…", value=0.4)')]},
{id:'p13',title:'Plotly charts',goal:'Bar, scatter, melt: everything in TP3.',parts:[
run(`import pandas as pd, streamlit as st
import plotly.express as px
df = pd.read_csv("tp2_buyingacar.csv")

fig1 = px.bar(df, x="label", y="price_dzd", title="Price of each car")
fig2 = px.scatter(df, x="year", y="price_dzd", text="model", title="Price vs Year (trade-off)")
col1, col2 = st.columns(2)
col1.plotly_chart(fig1)
col2.plotly_chart(fig2)`),
hook('<p>Always the same sentence: <code>px.shape(table, x="…", y="…")</code>. <b>Bar compares</b>, <b>scatter shows a trade-off</b> between two numbers, <b>histogram counts</b>.</p>'),
`<h3>melt: from wide to long</h3><p>To colour the bars by criterion, Plotly wants one row per (car, criterion). <code>melt</code> does that.</p>`,run(`import pandas as pd
wide = pd.DataFrame({"label": ["A", "B"], "price": [0.4, 0.0], "comfort": [0.0, 1.0]})
print(wide)
long = wide.melt(id_vars="label", value_vars=["price", "comfort"],
                 var_name="Criterion", value_name="Score")
print(long)`),
hook('<p>Melt an ice cube: a wide cube becomes a long puddle. 2 cars × 2 criteria = 4 rows.</p>'),
cf('p13a','Grouped bars from a melted table.','import pandas as pd, streamlit as st, plotly.express as [[px]]\nd = pd.DataFrame({"label": ["A","B"], "price": [0.4, 0], "comfort": [0, 1]})\nlong = d.[[melt]](id_vars="label", value_vars=["price","comfort"], var_name="Criterion", value_name="Score")\nfig = px.[[bar]](long, x="label", y="Score", [[color]]="Criterion", barmode="[[group]]")\nst.[[plotly_chart]](fig)'),
code('p13b','Make a bar chart of the indicators of TP4: x = EV, EVPI, EVSI, Cost and y = 303, 15, 0, 18. Show it in Streamlit.','import streamlit as st\nimport plotly.express as px\nimport pandas as pd\n','import streamlit as st\nimport plotly.express as px\nimport pandas as pd\ndf = pd.DataFrame({"indicator": ["EV", "EVPI", "EVSI", "Cost"], "value": [303, 15, 0, 18]})\nfig = px.bar(df, x="indicator", y="value", text="value", title="Indicators")\nst.plotly_chart(fig)','fs=seen("fig"); need(fs,"No chart on the page. Use st.plotly_chart(fig)."); d=fs[0]["data"][0]; need(d["type"]=="bar","Use px.bar."); need(sorted(map(float,d["y"]))==[0,15,18,303],"The y values should be 303, 15, 0, 18.")','Build a small DataFrame first.','<p>One problem with this chart: 303 crushes the other bars. In your TP4 report you made two charts, EV on one side and EVPI, EVSI, cost on the other. That is better. Say it if she asks "which chart is more adapted?".</p>')]},
{id:'p14',title:'numpy',goal:'Calculate on a whole table at once.',parts:[
`<p><b>numpy</b> multiplies whole lists with no loop. <code>@</code> means "multiply and add", exactly the Σ of EV.</p>`,run(`import numpy as np
p = np.array([0.25, 0.45, 0.30])
X = np.array([[120, 260, 520],     # Expand
              [180, 240, 300]])    # Maintain
print(X @ p)            # EV of both rows
print(X.max(axis=0))    # champion of each column
print(X.max(axis=0) @ p)# EPPI
print(np.sqrt(X) @ p)   # EU with root utility`),
hook('<p><code>axis=0</code> goes <b>down</b> the columns (0 falls to the ground). <code>axis=1</code> goes along the row (1 lying down).</p>'),
out('p14a','import numpy as np\nX = np.array([[1, 5], [7, 2]])\nprint(X.max(axis=0))','[7 5]','Champion of each column. numpy prints without commas.'),
cf('p14b','EVPI in three lines.','import numpy as np\np = np.array([0.35, 0.65])\nX = np.array(⟦8, 8], [5, 15], [-11, 22⟧)\nev = X [[@]] p\neppi = X.max(axis=[[0]]) @ p\nprint(round(eppi - ev.[[max]](), 2))','<p>5.6, the sports complex.</p>'),
code('p14c','Regret table: from X, create <code>regret</code> (column champion - cell) and <code>eol</code> (regret @ p).','import numpy as np\np = np.array([0.35, 0.65])\nX = np.array([[8, 8], [5, 15], [-11, 22]])\n','import numpy as np\np = np.array([0.35, 0.65])\nX = np.array([[8, 8], [5, 15], [-11, 22]])\nregret = X.max(axis=0) - X\neol = regret @ p\nprint(regret)\nprint(eol)','import numpy as np\nhas("regret","eol"); need(np.shape(regret)==(3,2),"regret should be a 3 x 2 table."); need((np.array(regret)==[[0,14],[3,7],[19,0]]).all(),"Regret = X.max(axis=0) - X."); need(np.allclose(eol,[9.1,5.6,6.65]),"eol = regret @ p")','X.max(axis=0) - X')]},
{id:'p15',title:'Your DSS toolbox',goal:'Every formula of the module as a function. If you can write these alone, you are ready.',parts:[
`<p>Write each one from memory. Then close the page, take paper, and write it again. The exam may be on paper.</p>`,
code('p15a','<b>ev(p, xs)</b>: expected value.','def ev(p, xs):\n    ','def ev(p, xs):\n    total = 0\n    for a, b in zip(p, xs):\n        total = total + a * b\n    return total\n\nprint(ev([0.4, 0.6], [5, -2]))','has("ev"); r=ev([.4,.6],[5,-2]); need(r is not None,"Use return."); need(close(r,.8),"ev([0.4,0.6],[5,-2]) should be 0.8."); need(close(ev([.25,.45,.3],[120,260,520]),303),"It must work with 3 states too (expected 303).")','zero, walk, add'),
code('p15b','<b>eppi(p, table)</b>: table is a dictionary such as {"Small": [8, 8], …}. Take the best value of each column.','def eppi(p, table):\n    rows = list(table.values())\n    ','def eppi(p, table):\n    rows = list(table.values())\n    total = 0\n    for j in range(len(p)):            # each state = each column\n        column = [row[j] for row in rows]\n        total = total + p[j] * max(column)\n    return total\n\nprint(eppi([0.35, 0.65], {"Small": [8, 8], "Medium": [5, 15], "Large": [-11, 22]}))','has("eppi"); r=eppi([.35,.65],{"S":[8,8],"M":[5,15],"L":[-11,22]}); need(r is not None,"Use return."); need(close(r,17.1),f"Sports complex should give 17.1, you give {r}."); need(close(eppi([.25,.45,.3],{"E":[120,260,520],"M":[180,240,300]}),318),"TP4 with three states should give 318.")','for j in range(len(p)): build the column j, take its max.'),
code('p15c','<b>eol(p, table)</b>: returns a dictionary {name: EOL}.','def eol(p, table):\n    rows = list(table.values())\n    best = [max(row[j] for row in rows) for j in range(len(p))]\n    result = {}\n    ','def eol(p, table):\n    rows = list(table.values())\n    best = [max(row[j] for row in rows) for j in range(len(p))]\n    result = {}\n    for name, row in table.items():\n        total = 0\n        for j in range(len(p)):\n            total = total + p[j] * (best[j] - row[j])\n        result[name] = total\n    return result\n\nprint(eol([0.35, 0.65], {"Small": [8, 8], "Medium": [5, 15], "Large": [-11, 22]}))','has("eol"); r=eol([.35,.65],{"S":[8,8],"M":[5,15],"L":[-11,22]}); need(isinstance(r,dict),"Return a dictionary."); need(all(close(r.get(k,99),v) for k,v in (("S",9.1),("M",5.6),("L",6.65))),f"Expected 9.1, 5.6, 6.65. You give {r}.")','regret = best[j] - row[j]'),
code('p15d','<b>bayes(prior, like)</b>: prior = P(states), like = P(message | each state). Return the list of P(state | message).','def bayes(prior, like):\n    ','def bayes(prior, like):\n    joint = [a * b for a, b in zip(prior, like)]\n    total = sum(joint)               # P(message)\n    return [j / total for j in joint]\n\nprint(bayes([0.4, 0.6], [0.7, 0.3]))','has("bayes"); r=bayes([.4,.6],[.7,.3]); need(r is not None,"Use return."); need(len(r)==2 and close(r[0],.6087) and close(r[1],.3913),f"Expected about [0.609, 0.391], you give {r}."); r=bayes([.25,.45,.3],[.15,.55,.85]); need(close(sum(r),1),"The new probabilities must add up to 1.")','joint = prior × like, then divide by the sum.'),
code('p15e','<b>evsi(prior, likes, table)</b>: likes is a list, one line per message. Shortcut: with joint probabilities you do not divide. EV with test = Σ over messages of max over alternatives of Σ joint × payoff.','def evsi(prior, likes, table):\n    without = max(sum(p * x for p, x in zip(prior, row)) for row in table.values())\n    with_test = 0\n    for like in likes:                 # each message\n        joint = [p * l for p, l in zip(prior, like)]\n        ','def evsi(prior, likes, table):\n    without = max(sum(p * x for p, x in zip(prior, row)) for row in table.values())\n    with_test = 0\n    for like in likes:                 # each message\n        joint = [p * l for p, l in zip(prior, like)]\n        with_test = with_test + max(sum(j * x for j, x in zip(joint, row)) for row in table.values())\n    return with_test - without\n\nplant = {"Expand": [120, 520], "Maintain": [180, 300]}\nprint(evsi([0.25, 0.75], [[0.95, 0.05], [0.05, 0.95]], plant))','has("evsi"); r=evsi([.25,.75],[[.95,.05],[.05,.95]],{"E":[120,520],"M":[180,300]}); need(r is not None,"Use return with_test - without."); need(close(r,6),f"TP4 simplified should give 6, you give {r}."); need(close(evsi([.4,.6],[[.7,.3],[.3,.7]],{"T":[5,-2],"N":[-10,4]}),.72),"Umbrella should give 0.72 (no rounding).")','Inside the loop: with_test += max( … for row in table.values())'),
code('p15f','<b>utility(p, xs)</b>: with U = √x, return three values: EU, CE, risk premium.','def utility(p, xs):\n    ','def utility(p, xs):\n    eu = sum(a * b ** 0.5 for a, b in zip(p, xs))\n    ce = eu ** 2\n    emv = sum(a * b for a, b in zip(p, xs))\n    return eu, ce, emv - ce\n\nprint(utility([0.5, 0.5], [400, 0]))','has("utility"); r=utility([.5,.5],[400,0]); need(r is not None and len(r)==3,"Return three values: return eu, ce, emv - ce"); need(close(r[0],10) and close(r[1],100) and close(r[2],100),f"For 400 or 0 I expect (10, 100, 100), you give {r}."); r=utility([.5,.5],[120,60]); need(close(r[0],9.35),"EU of 120 or 60 should be 9.35.")','CE is EU squared.'),
code('p15g','<b>saw(weights, rows, kinds)</b>: rows = {"A": [2.8, 4], …}, kinds = ["cost", "benefit"]. Normalise with min-max and return {name: score}.','def saw(weights, rows, kinds):\n    scores = {name: 0 for name in rows}\n    for j in range(len(weights)):\n        column = [r[j] for r in rows.values()]\n        mn, mx = min(column), max(column)\n        ','def saw(weights, rows, kinds):\n    scores = {name: 0 for name in rows}\n    for j in range(len(weights)):\n        column = [r[j] for r in rows.values()]\n        mn, mx = min(column), max(column)\n        for name, r in rows.items():\n            if kinds[j] == "benefit":\n                n = (r[j] - mn) / (mx - mn)\n            else:\n                n = (mx - r[j]) / (mx - mn)\n            scores[name] = scores[name] + weights[j] * n\n    return scores\n\nprint(saw([0.3, 0.7], {"A": [2.8, 4], "B": [3.0, 8], "C": [2.5, 6]}, ["cost", "benefit"]))','has("saw"); r=saw([.3,.7],{"A":[2.8,4],"B":[3.0,8],"C":[2.5,6]},["cost","benefit"]); need(isinstance(r,dict),"Return the dictionary scores."); need(all(close(r[k],v) for k,v in (("A",.12),("B",.7),("C",.65))),f"Cars should give 0.12, 0.7, 0.65. You give {r}.")','A second loop, on names, inside the first.'),
code('p15h','<b>ahp(M)</b>: M is the pairwise matrix (a list of rows). Return the weights and CR. RI is given.','RI = {3: 0.58, 4: 0.90, 5: 1.12}\n\ndef ahp(M):\n    n = len(M)\n    gm = []\n    for row in M:\n        product = 1\n        for a in row:\n            product = product * a\n        gm.append(product ** (1 / n))\n    w = [g / sum(gm) for g in gm]\n    ','RI = {3: 0.58, 4: 0.90, 5: 1.12}\n\ndef ahp(M):\n    n = len(M)\n    gm = []\n    for row in M:\n        product = 1\n        for a in row:\n            product = product * a\n        gm.append(product ** (1 / n))\n    w = [g / sum(gm) for g in gm]\n    lam = 0\n    for i in range(n):\n        r_i = sum(M[i][j] * w[j] for j in range(n))\n        lam = lam + r_i / w[i]\n    lam = lam / n\n    ci = (lam - n) / (n - 1)\n    return w, ci / RI[n]\n\nw, cr = ahp([[1, 3, 5], [1/3, 1, 2], [1/5, 1/2, 1]])\nprint([round(x, 3) for x in w], round(cr, 4))','has("ahp"); r=ahp([[1,3,5],[1/3,1,2],[1/5,1/2,1]]); need(r is not None and len(r)==2,"Return two things: return w, cr"); need(close(r[0][0],.648) and close(r[0][1],.230),"Weights should be 0.648, 0.230, 0.122."); need(close(r[1],.0032,.001),f"CR should be about 0.003, you give {r[1]}.")','λ = average of R_i / w_i, CI = (λ - n)/(n - 1), CR = CI / RI[n].')]}
];
PYL.forEach(l=>l.parts.forEach(p=>{if(p.t)p.from='Python: '+l.title}));
