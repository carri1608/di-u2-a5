export default function Clock({ time }) {
    let hours = time.getHours();
    let diaNoche = "day"
    if (hours >= 0 && hours <= 6) {
      diaNoche = "night"
    } 
    return (
      <h1 className={diaNoche}>
        {time.toLocaleTimeString()}
      </h1>
    );
  }
  