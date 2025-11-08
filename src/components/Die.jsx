export default function Die(props) {
  return (
    <button
      onClick={() => props.hold(props.die.id)}
      style={{ backgroundColor: props.die.isHeld ? "#59E391" : "white" }}
    >
      {props.die.value}
    </button>
  );
}
