export default function Team() {
  const players = [
    "Karan Singh (Setter/Spiker)",
    "Ankit Darwariya (Spiker)",
    "Manish Jayant (Middle Blocker)",
    "Manoj Darwariya (Libero/Setter)",
    "Jatin Darwariya (Blocker)",
    "Abhishek (Universal)",
    "Suraj Scientist (Opposite Spiker)"
  ];

  return (
    <section id="team" className="container py-5">
      <h2 className="text-center mb-4">Our Team</h2>
      <div className="row">
        {players.map((p, i) => (
          <div key={i} className="col-md-4 mb-3">
            <div className="card text-center">
              <div className="card-body">
                <h5>{p}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


