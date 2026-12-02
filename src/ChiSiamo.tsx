function ChiSiamo() {
  return (
    <div className="page" style={{ maxWidth: "800px", margin: "0 auto", padding: "20px", textAlign: "left" }}>
      
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>Chi siamo</h1>

      <p style={{ fontSize: "1.1rem", lineHeight: "1.8", marginBottom: "20px" }}>
        Ciao e benvenuti! <br />
        Siamo <strong>Alice, Aurora e Gaia</strong>, tre studentesse (e grandi appassionate di cartoni animati) del corso di <strong>Computer Grafica</strong> per Ingegneria del Cinema e dei Mezzi di Comunicazione del Politecnico di Torino.
      </p>

      <h2 style={{ marginTop: "40px", marginBottom: "16px" }}>Da dove nasce l'idea?</h2>
      <p style={{ lineHeight: "1.8", marginBottom: "20px" }}>
        Tutto è iniziato da una domanda semplice:<br /> 
        <em>Quanto sarebbe bello poter assaggiare i piatti che vediamo sullo schermo?</em> 
      </p>
      <p style={{ lineHeight: "1.8", marginBottom: "20px" }}>
        Abbiamo così creato <strong>TOPOLINO VUOLE IL BIS</strong>: un ricettario digitale che raccoglie i piatti più iconici e golosi dei cartoni animati della nostra infanzia. 
        Dal Krabby Patty di SpongeBob ai biscotti di Rapunzel, fino alla pasta al pesto di Luca!
      </p>

      <h2 style={{ marginTop: "40px", marginBottom: "16px" }}>Per chi è questo sito?</h2>
      <p style={{ lineHeight: "1.8", marginBottom: "16px" }}>
        Questo progetto è pensato per chiunque voglia sporcarsi le mani e mettersi all'opera ai fornelli, ma ha due obiettivi in particolare:
      </p>
      <ul style={{ lineHeight: "1.8", marginBottom: "24px", paddingLeft: "20px" }}>
        <li style={{ marginBottom: "12px" }}> 
          <strong>risvegliare il bambino che è dentro ogni adulto</strong>, tornando indietro nel tempo con un pizzico di nostalgia,
        </li>
        <li style={{ marginBottom: "12px" }}> 
          <strong>avvicinare i più piccoli alla cucina</strong> usando i loro cartoni preferiti come ponte magico.
        </li>
      </ul>
      <p style={{ lineHeight: "1.8", marginBottom: "20px" }}>
        Crediamo che cucinare insieme sia uno dei modi migliori per <strong>passare del tempo in famiglia</strong>, imparare qualcosa di nuovo e, soprattutto, <strong>creare ricordi indimenticabili</strong>. <br />
        Che siate genitori, nonni, fratelli maggiori o semplicemente dei grandi sognatori, qui c'è una ricetta (e una scusa per accendere i fornelli) per tutti.
      </p>

      <h2 style={{ marginTop: "40px", marginBottom: "16px" }}>La nostra avventura</h2>
      <p style={{ lineHeight: "1.8", marginBottom: "40px" }}>
        Abbiamo realizzato questo sito con tanto amore e qualche schizzo di farina per il nostro progetto d'esame. <br />  
        Speriamo che vi divertiate a esplorarlo tanto quanto noi ci siamo divertite a crearlo!
      </p>

      <div style={{ 
        textAlign: "center", 
        padding: "30px 20px", 
        backgroundColor: "var(--code-bg)", 
        borderRadius: "12px", 
        border: "1px solid var(--border)" 
      }}>
        <p style={{ fontSize: "1.2rem", fontWeight: "bold", color: "var(--text-h)", margin: 0, lineHeight: "1.5" }}>
          ✨ Quindi, allacciate i grembiuli... Topolino vuole il bis! ✨
        </p>
        <p style={{ fontSize: "1.1rem", marginTop: "16px", margin: 0, color: "var(--text)" }}>
          Buon divertimento e buon appetito!
        </p>
      </div>

    </div>
  );
}

export default ChiSiamo;