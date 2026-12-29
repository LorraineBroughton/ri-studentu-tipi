"""Flask lietotne: spēles sākums, jautājumi un rezultāta parādīšana."""

import os
import secrets
from flask import Flask, abort, redirect, render_template, request, session, url_for
from logika import JAUTAJUMI, TIPI, aprekinat_punktus, lideri

app = Flask(__name__)
# Lokālai testēšanai pietiek ar nejaušu atslēgu. Vercel jānorāda stabila SECRET_KEY.
atslega = os.environ.get("SECRET_KEY")
if os.environ.get("VERCEL") and not atslega:
    raise RuntimeError("Vercel vidē jāiestata SECRET_KEY.")
app.config["SECRET_KEY"] = atslega or secrets.token_hex(32)
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"


@app.get("/")
def sakums():
    return render_template("spele.html", skats="sakums", kopskaits=len(JAUTAJUMI))


@app.post("/sakt")
def sakt():
    session.clear()
    session["atbildes"] = {}
    return redirect(url_for("jautajums", numurs=1))


@app.route("/jautajums/<int:numurs>", methods=["GET", "POST"])
def jautajums(numurs):
    if not 1 <= numurs <= len(JAUTAJUMI):
        abort(404)
    if "atbildes" not in session:
        return redirect(url_for("sakums"))

    atbildes = session["atbildes"]
    # Neļaujam izlaist iepriekšējos jautājumus.
    for ieprieksejais in range(1, numurs):
        if str(ieprieksejais) not in atbildes:
            return redirect(url_for("jautajums", numurs=ieprieksejais))

    dati = JAUTAJUMI[numurs - 1]
    if request.method == "POST":
        izvele = request.form.get("atbilde", type=int)
        if izvele not in [a["id"] for a in dati["atbildes"]]:
            return render_template("spele.html", skats="jautajums", jautajums=dati,
                                   numurs=numurs, kopskaits=len(JAUTAJUMI),
                                   izvele=atbildes.get(str(numurs)),
                                   kluda="Lūdzu, izvēlies vienu atbildi."), 400
        atbildes[str(numurs)] = izvele
        session["atbildes"] = atbildes
        session.pop("izskirts", None)
        if numurs == len(JAUTAJUMI):
            return redirect(url_for("rezultats"))
        return redirect(url_for("jautajums", numurs=numurs + 1))

    return render_template("spele.html", skats="jautajums", jautajums=dati,
                           numurs=numurs, kopskaits=len(JAUTAJUMI),
                           izvele=atbildes.get(str(numurs)))


@app.route("/rezultats", methods=["GET", "POST"])
def rezultats():
    if "atbildes" not in session:
        return redirect(url_for("sakums"))
    atbildes = session["atbildes"]
    for numurs in range(1, len(JAUTAJUMI) + 1):
        if str(numurs) not in atbildes:
            return redirect(url_for("jautajums", numurs=numurs))
    punkti = aprekinat_punktus(atbildes)
    vienadi = lideri(punkti)

    if request.method == "POST":
        izvele = request.form.get("tips")
        if len(vienadi) < 2 or izvele not in vienadi:
            abort(400)
        session["izskirts"] = izvele
        return redirect(url_for("rezultats"))

    tips = session.get("izskirts")
    if len(vienadi) > 1 and tips not in vienadi:
        return render_template("spele.html", skats="izskirts",
                               varianti=[TIPI[t] for t in vienadi])
    if len(vienadi) == 1:
        tips = vienadi[0]
    return render_template("spele.html", skats="rezultats", tips=TIPI[tips],
                           punkti=punkti, visi_tipi=TIPI)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
