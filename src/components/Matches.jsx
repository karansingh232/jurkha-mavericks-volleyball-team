export default function Matches() {
  return (
    <section id="matches" className="container py-5">
      <h2 className="text-center mb-4">Matches</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Date</th>
            <th>Opponent</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>12 Jan 2026</td>
            <td>City Smashers</td>
            <td>Won</td>
          </tr>
          <tr>
            <td>20 Jan 2026</td>
            <td>Power Spikers</td>
            <td>Upcoming</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
